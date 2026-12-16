"""KadroOS Unified Company Brain — Department-Scoped Corporate Memory Service."""

import os
import re
from datetime import datetime, timezone
from pathlib import Path
from typing import Dict, List, Optional
from uuid import uuid4

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(
    title="KadroOS Unified Company Brain",
    description="10–15 kişilik takımlar için departman yetkili merkezi kurumsal hafıza ve bağlam arama servisi",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class BrainDocument(BaseModel):
    doc_id: str
    title: str
    department_scope: List[str] = Field(default_factory=lambda: ["all"])
    tags: List[str] = Field(default_factory=list)
    content: str
    updated_at: str


class CreateDocumentRequest(BaseModel):
    title: str
    department_scope: List[str] = Field(default_factory=lambda: ["all"])
    tags: List[str] = Field(default_factory=list)
    content: str


class SearchRequest(BaseModel):
    query: str
    department: Optional[str] = None
    top_k: int = Field(default=5, ge=1, le=20)


class SearchHit(BaseModel):
    doc_id: str
    title: str
    score: float
    department_scope: List[str]
    tags: List[str]
    snippet: str


DOCUMENTS_DB: Dict[str, BrainDocument] = {}


def _tokenize(text: str) -> set[str]:
    return set(re.findall(r"[a-zA-Z0-9çğıöşüÇĞİÖŞÜ]{2,}", text.lower()))


def _load_initial_context() -> None:
    if DOCUMENTS_DB:
        return
    repo_root = Path(__file__).resolve().parents[3]
    env_path = os.getenv("COMPANY_CONTEXT_PATH")
    candidates = [
        Path(env_path) if env_path else None,
        Path("/app/docs/COMPANY_CONTEXT.template.md"),
        repo_root / "docs" / "sablonlar" / "COMPANY_CONTEXT.template.md",
    ]
    raw_text = ""
    for candidate in candidates:
        if candidate and candidate.exists():
            raw_text = candidate.read_text(encoding="utf-8")
            break

    now = datetime.now(timezone.utc).isoformat()
    if raw_text:
        sections = re.split(r"\n##\s+", raw_text)
        for idx, section in enumerate(sections[1:], start=1):
            lines = section.strip().splitlines()
            title = lines[0].strip() if lines else f"Bölüm {idx}"
            body = "\n".join(lines[1:]).strip()
            doc_id = f"CTX-{idx:03d}"
            DOCUMENTS_DB[doc_id] = BrainDocument(
                doc_id=doc_id,
                title=title,
                department_scope=["all"],
                tags=["company_context", "constitution"],
                content=body,
                updated_at=now,
            )
    else:
        DOCUMENTS_DB["CTX-001"] = BrainDocument(
            doc_id="CTX-001",
            title="Şirket Anayasası ve Fiyatlandırma Politikası",
            department_scope=["all"],
            tags=["pricing", "brand"],
            content="Standart vade 15 gündür. %10 üzeri indirimler @mert_sales onayı gerektirir.",
            updated_at=now,
        )


@app.get("/health")
def health() -> Dict[str, object]:
    return {"status": "ok", "service": "kadro-company-brain", "documents": len(DOCUMENTS_DB)}


@app.get("/api/v1/documents", response_model=List[BrainDocument])
def list_documents(department: Optional[str] = None) -> List[BrainDocument]:
    docs = list(DOCUMENTS_DB.values())
    if department:
        docs = [d for d in docs if "all" in d.department_scope or department in d.department_scope]
    return docs


@app.post("/api/v1/documents", response_model=BrainDocument)
def create_document(req: CreateDocumentRequest) -> BrainDocument:
    doc = BrainDocument(
        doc_id=f"DOC-{uuid4().hex[:6].upper()}",
        title=req.title,
        department_scope=req.department_scope or ["all"],
        tags=req.tags,
        content=req.content,
        updated_at=datetime.now(timezone.utc).isoformat(),
    )
    DOCUMENTS_DB[doc.doc_id] = doc
    return doc


@app.post("/api/v1/search", response_model=List[SearchHit])
def search_documents(req: SearchRequest) -> List[SearchHit]:
    query_tokens = _tokenize(req.query)
    if not query_tokens:
        return []

    hits: List[SearchHit] = []
    for doc in DOCUMENTS_DB.values():
        if req.department and "all" not in doc.department_scope and req.department not in doc.department_scope:
            continue
        doc_tokens = _tokenize(f"{doc.title} {' '.join(doc.tags)} {doc.content}")
        if not doc_tokens:
            continue
        overlap = len(query_tokens & doc_tokens)
        if overlap == 0:
            continue
        score = round(overlap / len(query_tokens), 3)
        hits.append(
            SearchHit(
                doc_id=doc.doc_id,
                title=doc.title,
                score=score,
                department_scope=doc.department_scope,
                tags=doc.tags,
                snippet=doc.content[:260],
            )
        )

    hits.sort(key=lambda h: h.score, reverse=True)
    return hits[: req.top_k]


_load_initial_context()
