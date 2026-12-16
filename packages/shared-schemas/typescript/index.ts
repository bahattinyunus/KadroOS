export type RoutingDecision =
  | "autonomous_execute"
  | "audit_then_approve"
  | "human_lead_required";

export interface AgentConfig {
  id: string;
  role: string;
  max_autonomy: "full" | "approval_required" | "eval_gated";
  approval_rule?: string;
}

export interface DepartmentSummary {
  id: string;
  label: string;
  human_leads: string[];
  autonomy_threshold: number;
  financial_approval_limit_try: number;
  daily_budget_usd: number;
  agents: AgentConfig[];
}

export interface TaskRequest {
  sop_id: string;
  department: string;
  title: string;
  estimated_financial_impact_try: number;
  external_communication: boolean;
  ambiguity_score: number;
  estimated_llm_cost_usd?: number;
  draft_output?: string;
  payload?: Record<string, unknown>;
}

export interface TaskRecord {
  task_id: string;
  sop_id: string;
  department: string;
  title: string;
  risk_score: number;
  decision: RoutingDecision;
  assigned_actor: string;
  status: string;
  created_at: string;
  estimated_financial_impact_try: number;
  external_communication: boolean;
  estimated_llm_cost_usd: number;
  audit_passed: boolean;
  audit_notes: string[];
}

export interface TelemetrySummary {
  organization_name: string;
  human_headcount: number;
  total_agents: number;
  total_tasks: number;
  autonomous_tasks: number;
  pending_approvals: number;
  approved_tasks: number;
  revision_requested_tasks: number;
  autonomy_rate_pct: number;
  estimated_hours_saved: number;
  leverage_ratio: number;
  daily_llm_spend_usd: number;
  daily_llm_budget_usd: number;
  budget_utilization_pct: number;
  by_department: Record<
    string,
    {
      label: string;
      total_tasks: number;
      autonomous_tasks: number;
      pending_approvals: number;
      spend_usd: number;
      budget_usd: number;
    }
  >;
}

export interface AuditResult {
  passed: boolean;
  score: number;
  violations: string[];
  warnings: string[];
  checked_at: string;
}

export interface BrainDocument {
  doc_id: string;
  title: string;
  department_scope: string[];
  tags: string[];
  content: string;
  updated_at: string;
}
