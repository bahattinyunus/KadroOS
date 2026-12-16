export type RoutingDecision =
  | "autonomous_execute"
  | "audit_then_approve"
  | "human_lead_required";

export interface AgentInfo {
  id: string;
  role: string;
  max_autonomy: string;
  approval_rule?: string;
}

export interface DepartmentInfo {
  id: string;
  label: string;
  human_leads: string[];
  autonomy_threshold: number;
  financial_approval_limit_try: number;
  daily_budget_usd: number;
  agents: AgentInfo[];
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

export interface TelemetryData {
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

export interface OrganizationResponse {
  version: string;
  organization: { name: string; tier: string; headcount_human: number };
  governance: { daily_llm_budget_usd: number };
  departments: DepartmentInfo[];
}

export const ORCHESTRATOR_URL =
  process.env.NEXT_PUBLIC_ORCHESTRATOR_URL || "http://localhost:8000";
export const AUDIT_URL =
  process.env.NEXT_PUBLIC_AUDIT_URL || "http://localhost:8002";

export const FALLBACK_ORG: OrganizationResponse = {
  version: "1.0",
  organization: {
    name: "Ornek Teknoloji ve Ticaret A.S.",
    tier: "core_team_10_15",
    headcount_human: 12,
  },
  governance: { daily_llm_budget_usd: 25.0 },
  departments: [
    {
      id: "growth_sales",
      label: "Büyüme, Pazarlama ve Satış",
      human_leads: ["@selin_growth", "@mert_sales"],
      autonomy_threshold: 0.4,
      financial_approval_limit_try: 50000,
      daily_budget_usd: 7.0,
      agents: [
        { id: "lead-researcher", role: "B2B Müşteri İstihbarat Ajanı", max_autonomy: "full" },
        { id: "proposal-drafter", role: "Teklif Hazırlama Ajanı", max_autonomy: "approval_required" },
      ],
    },
    {
      id: "operations_support",
      label: "Operasyon ve Müşteri Deneyimi",
      human_leads: ["@ayse_ops"],
      autonomy_threshold: 0.3,
      financial_approval_limit_try: 10000,
      daily_budget_usd: 4.5,
      agents: [
        { id: "tier1-support", role: "Müşteri Destek Ajanı", max_autonomy: "full" },
        { id: "refund-escalator", role: "İade Analiz Ajanı", max_autonomy: "approval_required" },
      ],
    },
    {
      id: "product_tech",
      label: "Ürün ve Teknoloji",
      human_leads: ["@bahattinyunus", "@can_architect"],
      autonomy_threshold: 0.35,
      financial_approval_limit_try: 25000,
      daily_budget_usd: 6.0,
      agents: [
        { id: "spec-builder", role: "Ürün Şartname Ajanı", max_autonomy: "full" },
        { id: "coding-executor", role: "Otonom Geliştirme Ajanı", max_autonomy: "eval_gated" },
      ],
    },
    {
      id: "finance_legal",
      label: "Finans, Hukuk ve İdari İşler",
      human_leads: ["@elif_finance"],
      autonomy_threshold: 0.2,
      financial_approval_limit_try: 15000,
      daily_budget_usd: 2.5,
      agents: [
        { id: "finops-auditor", role: "Fatura ve AI FinOps Denetim Ajanı", max_autonomy: "approval_required" },
      ],
    },
  ],
};

export const FALLBACK_TASKS: TaskRecord[] = [
  {
    task_id: "TSK-DEMO001",
    sop_id: "SOP-SALES-001",
    department: "growth_sales",
    title: "12 yeni B2B inbound lead için web ve LinkedIn zenginleştirme",
    risk_score: 0.03,
    decision: "autonomous_execute",
    assigned_actor: "agent:lead-researcher",
    status: "running_autonomous",
    created_at: new Date().toISOString(),
    estimated_financial_impact_try: 0,
    external_communication: false,
    estimated_llm_cost_usd: 0.22,
    audit_passed: true,
    audit_notes: ["Risk skoru: 0.03 (Eşik: 0.40)", "Yönlendirme kararı: autonomous_execute"],
  },
  {
    task_id: "TSK-DEMO002",
    sop_id: "SOP-SALES-004",
    department: "growth_sales",
    title: "Anadolu Lojistik A.Ş. için 75.000 TRY yıllık teklif taslağı",
    risk_score: 0.775,
    decision: "human_lead_required",
    assigned_actor: "human:@selin_growth",
    status: "assigned_to_human_lead",
    created_at: new Date().toISOString(),
    estimated_financial_impact_try: 75000,
    external_communication: true,
    estimated_llm_cost_usd: 0.45,
    audit_passed: true,
    audit_notes: ["Risk skoru: 0.775 (Eşik: 0.40)", "Yönlendirme kararı: human_lead_required"],
  },
  {
    task_id: "TSK-DEMO003",
    sop_id: "SOP-TECH-007",
    department: "product_tech",
    title: "Webhook imza doğrulama modülü ve birim test PR taslağı",
    risk_score: 0.15,
    decision: "autonomous_execute",
    assigned_actor: "agent:spec-builder",
    status: "running_autonomous",
    created_at: new Date().toISOString(),
    estimated_financial_impact_try: 5000,
    external_communication: false,
    estimated_llm_cost_usd: 0.64,
    audit_passed: true,
    audit_notes: ["Risk skoru: 0.15 (Eşik: 0.35)", "Yönlendirme kararı: autonomous_execute"],
  },
];

export const DEFAULT_SOP_YAML = `sop_id: "SOP-SALES-004"
title: "Kurumsal Müşteri Talebi Değerlendirme ve Teklif Oluşturma"
department: "growth_sales"
owner: "@mert_sales"

trigger:
  source: "crm_inbound_lead"
  condition: "company_size >= 10"

steps:
  - step: 1
    agent: "lead-researcher"
    action: "Şirket web sitesini ve sektörünü araştır; CRM kaydını zenginleştir."
    autonomy: "full"
  - step: 2
    type: "audit_gate"
    checks:
      - "Teklifte onaylanmamış indirim oranı bulunmamalı"
      - "Marka dili ve KVKK uyumu eksiksiz olmalı"
  - step: 3
    type: "human_approval"
    approver: "@mert_sales"
    condition: "estimated_deal_value_try >= 50000"
`;
