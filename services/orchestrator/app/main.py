"""KadroOS Hybrid Work Orchestrator — FastAPI Control Plane Backend."""

from datetime import datetime, timezone
from enum import Enum
from typing import Any, Dict, List, Optional
from uuid import uuid4

import yaml
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from .config_loader import load_kadro_config, load_sops

app = FastAPI(
    title="KadroOS Hybrid Work Orchestrator",
    description="10–15 kişilik takımlar için insan + ajan görev yönlendirme, onay kuyruğu ve AI FinOps motoru",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class RoutingDecision(str, Enum):
    AUTONOMOUS_EXECUTE = "autonomous_execute"
    AUDIT_THEN_APPROVE = "audit_then_approve"
    HUMAN_LEAD_REQUIRED = "human_lead_required"


class TaskRequest(BaseModel):
    sop_id: str = Field(..., examples=["SOP-SALES-004"])
    department: str = Field(..., examples=["growth_sales"])
    title: str = Field(..., examples=["Acme A.Ş. için kurumsal teklif oluşturma"])
    estimated_financial_impact_try: float = Field(default=0.0, ge=0.0)
    external_communication: bool = Field(
        default=False,
        description="Çıktı şirket dışındaki bir müşteriye veya kuruma mı gidecek?",
    )
    ambiguity_score: float = Field(
        default=0.2,
        ge=0.0,
        le=1.0,
        description="Görevin şartname netliği (0: tamamen net, 1: yüksek belirsizlik)",
    )
    estimated_llm_cost_usd: float = Field(default=0.18, ge=0.0)
    draft_output: str = Field(default="")
    payload: Dict[str, Any] = Field(default_factory=dict)


class TaskRecord(BaseModel):
    task_id: str
    sop_id: str
    department: str
    title: str
    risk_score: float
    decision: RoutingDecision
    assigned_actor: str
    status: str
    created_at: str
    estimated_financial_impact_try: float = 0.0
    external_communication: bool = False
    estimated_llm_cost_usd: float = 0.18
    audit_passed: bool = True
    audit_notes: List[str] = Field(default_factory=list)


class ApprovalDecisionRequest(BaseModel):
    approved: bool
    reviewer: str
    note: str = ""


class SOPValidationRequest(BaseModel):
    yaml_content: str


class SOPValidationResponse(BaseModel):
    valid: bool
    sop_id: Optional[str] = None
    step_count: int = 0
    errors: List[str] = Field(default_factory=list)
    parsed: Optional[Dict[str, Any]] = None


KADRO_CONFIG: Dict[str, Any] = load_kadro_config()
SOPS_STORE: List[Dict[str, Any]] = load_sops()
TASKS_DB: Dict[str, TaskRecord] = {}


def _get_department_policy(department: str) -> Dict[str, Any]:
    dept = KADRO_CONFIG.get("departments", {}).get(department)
    if not dept:
        raise HTTPException(status_code=404, detail=f"Bilinmeyen departman: {department}")
    return dept


def calculate_risk_score(task: TaskRequest, policy: Dict[str, Any]) -> float:
    """Finansal etki (%45), dış iletişim (%25) ve belirsizlik (%30) üzerinden 0.0 - 1.0 risk skoru hesaplar."""
    limit = max(float(policy.get("financial_approval_limit_try", 25000.0)), 1.0)
    financial_factor = min(task.estimated_financial_impact_try / limit, 1.0) * 0.45
    external_factor = 0.25 if task.external_communication else 0.0
    ambiguity_factor = task.ambiguity_score * 0.30
    return round(min(financial_factor + external_factor + ambiguity_factor, 1.0), 3)


def _current_daily_spend() -> float:
    return round(sum(t.estimated_llm_cost_usd for t in TASKS_DB.values()), 4)


def _seed_demo_tasks() -> None:
    if TASKS_DB:
        return
    samples = [
        TaskRequest(
            sop_id="SOP-SALES-001",
            department="growth_sales",
            title="12 yeni B2B inbound lead için web ve LinkedIn zenginleştirme",
            estimated_financial_impact_try=0.0,
            external_communication=False,
            ambiguity_score=0.1,
            estimated_llm_cost_usd=0.22,
        ),
        TaskRequest(
            sop_id="SOP-SALES-004",
            department="growth_sales",
            title="Anadolu Lojistik A.Ş. için 75.000 TRY yıllık teklif taslağı",
            estimated_financial_impact_try=75000.0,
            external_communication=True,
            ambiguity_score=0.25,
            estimated_llm_cost_usd=0.45,
        ),
        TaskRequest(
            sop_id="SOP-OPS-002",
            department="operations_support",
            title="Müşteri destek talebi: Fatura PDF erişim ve onboarding rehberi",
            estimated_financial_impact_try=0.0,
            external_communication=False,
            ambiguity_score=0.15,
            estimated_llm_cost_usd=0.12,
        ),
        TaskRequest(
            sop_id="SOP-TECH-007",
            department="product_tech",
            title="Webhook imza doğrulama modülü ve birim test PR taslağı",
            estimated_financial_impact_try=5000.0,
            external_communication=False,
            ambiguity_score=0.2,
            estimated_llm_cost_usd=0.64,
        ),
        TaskRequest(
            sop_id="SOP-FIN-003",
            department="finance_legal",
            title="Tedarikçi 45 gün vade değişikliği ve sözleşme ek protokol taslağı",
            estimated_financial_impact_try=32000.0,
            external_communication=True,
            ambiguity_score=0.4,
            estimated_llm_cost_usd=0.38,
        ),
    ]
    for sample in samples:
        route_task(sample)


@app.get("/health")
def health() -> Dict[str, Any]:
    return {
        "status": "ok",
        "service": "kadro-orchestrator",
        "organization": KADRO_CONFIG.get("organization", {}).get("name"),
        "departments": len(KADRO_CONFIG.get("departments", {})),
    }


@app.get("/api/v1/organization")
def get_organization() -> Dict[str, Any]:
    departments_list = []
    for dept_id, dept in KADRO_CONFIG.get("departments", {}).items():
        departments_list.append(
            {
                "id": dept_id,
                "label": dept.get("label", dept_id),
                "human_leads": dept.get("human_leads", []),
                "autonomy_threshold": dept.get("autonomy_threshold", 0.35),
                "financial_approval_limit_try": dept.get("financial_approval_limit_try", 25000.0),
                "daily_budget_usd": dept.get("daily_budget_usd", 5.0),
                "agents": dept.get("agents", []),
            }
        )
    return {
        "version": KADRO_CONFIG.get("version", "1.0"),
        "organization": KADRO_CONFIG.get("organization", {}),
        "governance": KADRO_CONFIG.get("governance", {}),
        "departments": departments_list,
    }


@app.get("/api/v1/sops")
def list_sops() -> List[Dict[str, Any]]:
    return SOPS_STORE


@app.post("/api/v1/sops/validate", response_model=SOPValidationResponse)
def validate_sop(req: SOPValidationRequest) -> SOPValidationResponse:
    errors: List[str] = []
    try:
        parsed = yaml.safe_load(req.yaml_content)
    except yaml.YAMLError as exc:
        return SOPValidationResponse(valid=False, errors=[f"YAML sözdizimi hatası: {exc}"])

    if not isinstance(parsed, dict):
        return SOPValidationResponse(valid=False, errors=["SOP kökü bir YAML nesnesi olmalıdır."])

    for required_key in ("sop_id", "title", "department", "owner", "steps"):
        if required_key not in parsed or not parsed[required_key]:
            errors.append(f"Zorunlu alan eksik: '{required_key}'")

    dept = parsed.get("department")
    if dept and dept not in KADRO_CONFIG.get("departments", {}):
        errors.append(f"Tanımsız departman: '{dept}'")

    steps = parsed.get("steps", [])
    if not isinstance(steps, list) or len(steps) == 0:
        errors.append("En az 1 iş adımı ('steps') tanımlanmalıdır.")

    return SOPValidationResponse(
        valid=len(errors) == 0,
        sop_id=parsed.get("sop_id"),
        step_count=len(steps) if isinstance(steps, list) else 0,
        errors=errors,
        parsed=parsed if len(errors) == 0 else None,
    )


@app.post("/api/v1/tasks/route", response_model=TaskRecord)
def route_task(task: TaskRequest) -> TaskRecord:
    policy = _get_department_policy(task.department)
    risk_score = calculate_risk_score(task, policy)
    threshold = float(policy.get("autonomy_threshold", 0.35))
    human_leads = policy.get("human_leads", ["@lead"])
    primary_lead = human_leads[0] if human_leads else "@lead"
    agents = policy.get("agents", [])
    default_agent = agents[0]["id"] if agents else "general-agent"

    daily_budget = float(KADRO_CONFIG.get("governance", {}).get("daily_llm_budget_usd", 25.0))
    projected_spend = _current_daily_spend() + task.estimated_llm_cost_usd
    budget_exceeded = projected_spend > daily_budget

    audit_notes = [
        f"Risk skoru: {risk_score} (Departman eşiği: {threshold})",
    ]

    if budget_exceeded:
        decision = RoutingDecision.HUMAN_LEAD_REQUIRED
        assigned_actor = f"human:{primary_lead}"
        status = "assigned_to_human_lead"
        audit_notes.append(
            f"FinOps Bütçe Koruması: Günlük limit ({daily_budget} USD) aşılacağı için insan onayına yükseltildi."
        )
    elif risk_score < threshold and not task.external_communication:
        decision = RoutingDecision.AUTONOMOUS_EXECUTE
        assigned_actor = f"agent:{default_agent}"
        status = "running_autonomous"
    elif risk_score < 0.70:
        decision = RoutingDecision.AUDIT_THEN_APPROVE
        assigned_actor = f"agent:{default_agent} -> human:{primary_lead}"
        status = "awaiting_human_approval"
    else:
        decision = RoutingDecision.HUMAN_LEAD_REQUIRED
        assigned_actor = f"human:{primary_lead}"
        status = "assigned_to_human_lead"

    audit_notes.append(f"Yönlendirme kararı: {decision.value}")

    record = TaskRecord(
        task_id=f"TSK-{uuid4().hex[:8].upper()}",
        sop_id=task.sop_id,
        department=task.department,
        title=task.title,
        risk_score=risk_score,
        decision=decision,
        assigned_actor=assigned_actor,
        status=status,
        created_at=datetime.now(timezone.utc).isoformat(),
        estimated_financial_impact_try=task.estimated_financial_impact_try,
        external_communication=task.external_communication,
        estimated_llm_cost_usd=task.estimated_llm_cost_usd,
        audit_passed=not budget_exceeded,
        audit_notes=audit_notes,
    )
    TASKS_DB[record.task_id] = record
    return record


@app.get("/api/v1/tasks", response_model=List[TaskRecord])
def list_tasks(department: Optional[str] = None) -> List[TaskRecord]:
    records = list(TASKS_DB.values())
    if department:
        records = [r for r in records if r.department == department]
    return sorted(records, key=lambda r: r.created_at, reverse=True)


@app.get("/api/v1/approvals/pending", response_model=List[TaskRecord])
def list_pending_approvals(department: Optional[str] = None) -> List[TaskRecord]:
    results = [
        t
        for t in TASKS_DB.values()
        if t.status in ("awaiting_human_approval", "assigned_to_human_lead")
    ]
    if department:
        results = [t for t in results if t.department == department]
    return sorted(results, key=lambda r: r.risk_score, reverse=True)


@app.post("/api/v1/approvals/{task_id}/decide", response_model=TaskRecord)
def decide_approval(
    task_id: str,
    body: Optional[ApprovalDecisionRequest] = None,
    approved: Optional[bool] = None,
    reviewer: Optional[str] = None,
    note: str = "",
) -> TaskRecord:
    """Birim liderinin ajan çıktısını onaylaması veya revizyona göndermesi (JSON body veya query params destekler)."""
    record = TASKS_DB.get(task_id)
    if not record:
        raise HTTPException(status_code=404, detail="Görev bulunamadı")

    final_approved = body.approved if body is not None else approved
    final_reviewer = body.reviewer if body is not None else reviewer
    final_note = body.note if body is not None else note

    if final_approved is None or not final_reviewer:
        raise HTTPException(status_code=422, detail="'approved' ve 'reviewer' alanları zorunludur.")

    timestamp = datetime.now(timezone.utc).isoformat()
    if final_approved:
        record.status = "approved_and_executed"
        record.audit_notes.append(f"[{timestamp}] {final_reviewer} tarafından onaylandı. Not: {final_note}")
    else:
        record.status = "revision_requested"
        record.audit_notes.append(f"[{timestamp}] {final_reviewer} revizyon istedi. Sebep: {final_note}")

    return record


@app.get("/api/v1/telemetry")
def get_telemetry() -> Dict[str, Any]:
    tasks = list(TASKS_DB.values())
    total_tasks = len(tasks)
    autonomous_tasks = sum(1 for t in tasks if t.decision == RoutingDecision.AUTONOMOUS_EXECUTE)
    pending_approvals = sum(
        1 for t in tasks if t.status in ("awaiting_human_approval", "assigned_to_human_lead")
    )
    approved_tasks = sum(1 for t in tasks if t.status == "approved_and_executed")
    revision_tasks = sum(1 for t in tasks if t.status == "revision_requested")

    autonomy_rate = round((autonomous_tasks / total_tasks) * 100, 1) if total_tasks else 0.0
    estimated_hours_saved = round(autonomous_tasks * 2.5 + approved_tasks * 1.5, 1)
    daily_spend = _current_daily_spend()
    daily_budget = float(KADRO_CONFIG.get("governance", {}).get("daily_llm_budget_usd", 25.0))
    budget_util = round((daily_spend / daily_budget) * 100, 1) if daily_budget > 0 else 0.0

    departments = KADRO_CONFIG.get("departments", {})
    total_agents = sum(len(d.get("agents", [])) for d in departments.values())
    human_headcount = int(KADRO_CONFIG.get("organization", {}).get("headcount_human", 12))
    leverage_ratio = round(1.0 + (total_agents * 0.55) + (autonomy_rate / 100.0) * 1.5, 2)

    by_department: Dict[str, Any] = {}
    for dept_id, dept in departments.items():
        dept_tasks = [t for t in tasks if t.department == dept_id]
        by_department[dept_id] = {
            "label": dept.get("label", dept_id),
            "total_tasks": len(dept_tasks),
            "autonomous_tasks": sum(
                1 for t in dept_tasks if t.decision == RoutingDecision.AUTONOMOUS_EXECUTE
            ),
            "pending_approvals": sum(
                1 for t in dept_tasks if t.status in ("awaiting_human_approval", "assigned_to_human_lead")
            ),
            "spend_usd": round(sum(t.estimated_llm_cost_usd for t in dept_tasks), 3),
            "budget_usd": float(dept.get("daily_budget_usd", 5.0)),
        }

    return {
        "organization_name": KADRO_CONFIG.get("organization", {}).get("name", "KadroOS Org"),
        "human_headcount": human_headcount,
        "total_agents": total_agents,
        "total_tasks": total_tasks,
        "autonomous_tasks": autonomous_tasks,
        "pending_approvals": pending_approvals,
        "approved_tasks": approved_tasks,
        "revision_requested_tasks": revision_tasks,
        "autonomy_rate_pct": autonomy_rate,
        "estimated_hours_saved": estimated_hours_saved,
        "leverage_ratio": leverage_ratio,
        "daily_llm_spend_usd": daily_spend,
        "daily_llm_budget_usd": daily_budget,
        "budget_utilization_pct": budget_util,
        "by_department": by_department,
    }


_seed_demo_tasks()
