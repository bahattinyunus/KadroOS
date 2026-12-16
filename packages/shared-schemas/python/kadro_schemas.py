"""Shared Pydantic v2 schemas for KadroOS services."""

from enum import Enum
from typing import Any, Dict, List, Optional
from pydantic import BaseModel, Field


class RoutingDecision(str, Enum):
    AUTONOMOUS_EXECUTE = "autonomous_execute"
    AUDIT_THEN_APPROVE = "audit_then_approve"
    HUMAN_LEAD_REQUIRED = "human_lead_required"


class AutonomyLevel(str, Enum):
    FULL = "full"
    APPROVAL_REQUIRED = "approval_required"
    EVAL_GATED = "eval_gated"


class AgentConfig(BaseModel):
    id: str
    role: str
    max_autonomy: AutonomyLevel = AutonomyLevel.FULL
    approval_rule: Optional[str] = None


class DepartmentConfig(BaseModel):
    label: str
    human_leads: List[str]
    autonomy_threshold: float = Field(ge=0.0, le=1.0)
    financial_approval_limit_try: float = Field(gt=0.0)
    daily_budget_usd: float = Field(default=5.0, ge=0.0)
    agents: List[AgentConfig] = Field(default_factory=list)


class GovernanceConfig(BaseModel):
    daily_llm_budget_usd: float = 25.0
    audit_log_retention_days: int = 365
    require_audit_before_external: bool = True


class OrganizationMeta(BaseModel):
    name: str
    tier: str = "core_team_10_15"
    headcount_human: int = Field(default=12, ge=1)


class KadroConfig(BaseModel):
    version: str = "1.0"
    organization: OrganizationMeta
    departments: Dict[str, DepartmentConfig]
    governance: GovernanceConfig = Field(default_factory=GovernanceConfig)


class SOPStep(BaseModel):
    step: int
    agent: Optional[str] = None
    type: Optional[str] = None
    action: Optional[str] = None
    autonomy: Optional[str] = None
    approver: Optional[str] = None
    condition: Optional[str] = None
    checks: List[str] = Field(default_factory=list)


class SOPTrigger(BaseModel):
    source: str
    condition: str = ""


class SOPSpec(BaseModel):
    sop_id: str
    title: str
    department: str
    owner: str
    trigger: SOPTrigger
    steps: List[SOPStep]
