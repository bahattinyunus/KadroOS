"""KadroOS Audit Gatekeeper — Automated Brand, Financial & KVKK Policy Evaluator."""

import re
from datetime import datetime, timezone
from typing import Dict, List

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(
    title="KadroOS Audit Gatekeeper",
    description="Ajan çıktılarının marka dili, indirim yetkisi ve KVKK/GDPR uyumluluğunu denetleyen kalite kapısı",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

FORBIDDEN_PHRASES = [
    "kesinlikle",
    "%100 garanti",
    "yüzde yüz garanti",
    "sınırsız indirim",
    "rakibimiz berbat",
]

IBAN_PATTERN = re.compile(r"\bTR\d{24}\b", re.IGNORECASE)
TCKN_PATTERN = re.compile(r"\b[1-9]\d{10}\b")
DISCOUNT_PATTERN = re.compile(r"%\s*(\d{1,2})\s*(?:indirim|iskonto)", re.IGNORECASE)


class AuditRequest(BaseModel):
    department: str = Field(default="growth_sales")
    content: str
    external_communication: bool = True
    max_allowed_discount_pct: int = Field(default=10, ge=0, le=100)


class AuditResult(BaseModel):
    passed: bool
    score: float
    violations: List[str] = Field(default_factory=list)
    warnings: List[str] = Field(default_factory=list)
    checked_at: str


@app.get("/health")
def health() -> Dict[str, str]:
    return {"status": "ok", "service": "kadro-audit-gatekeeper"}


@app.post("/api/v1/audit/evaluate", response_model=AuditResult)
def evaluate_output(req: AuditRequest) -> AuditResult:
    violations: List[str] = []
    warnings: List[str] = []
    lower_text = req.content.lower()

    for phrase in FORBIDDEN_PHRASES:
        if phrase in lower_text:
            violations.append(f"Yasaklı marka ifadesi tespit edildi: '{phrase}'")

    for match in DISCOUNT_PATTERN.finditer(req.content):
        pct = int(match.group(1))
        if pct > req.max_allowed_discount_pct:
            violations.append(
                f"Yetkisiz indirim oranı tespit edildi: %{pct} (Otonom sınır: %{req.max_allowed_discount_pct})"
            )

    if IBAN_PATTERN.search(req.content):
        violations.append("KVKK/Güvenlik ihlali: Çıktıda ham IBAN numarası tespit edildi.")

    if TCKN_PATTERN.search(req.content):
        violations.append("KVKK/Güvenlik ihlali: Çıktıda 11 haneli kimlik numarası (TCKN) tespit edildi.")

    if req.external_communication and len(req.content.strip()) < 30:
        warnings.append("Dış iletişim taslağı olağandışı derecede kısa; bağlam eksikliği olabilir.")

    score = max(0.0, round(1.0 - (len(violations) * 0.35) - (len(warnings) * 0.1), 2))
    return AuditResult(
        passed=len(violations) == 0,
        score=score,
        violations=violations,
        warnings=warnings,
        checked_at=datetime.now(timezone.utc).isoformat(),
    )
