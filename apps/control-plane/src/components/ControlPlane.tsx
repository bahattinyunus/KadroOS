"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  Activity,
  Bot,
  CheckCircle2,
  FileCode2,
  Gauge,
  Send,
  ShieldAlert,
  ShieldCheck,
  Users,
  XCircle,
} from "lucide-react";
import {
  AUDIT_URL,
  DEFAULT_SOP_YAML,
  FALLBACK_ORG,
  FALLBACK_TASKS,
  ORCHESTRATOR_URL,
  OrganizationResponse,
  TaskRecord,
  TelemetryData,
} from "@/lib/api";

type TabKey = "overview" | "router" | "approvals" | "sop" | "org";

export function ControlPlane() {
  const [activeTab, setActiveTab] = useState<TabKey>("overview");
  const [backendConnected, setBackendConnected] = useState(false);
  const [org, setOrg] = useState<OrganizationResponse>(FALLBACK_ORG);
  const [tasks, setTasks] = useState<TaskRecord[]>(FALLBACK_TASKS);
  const [telemetry, setTelemetry] = useState<TelemetryData | null>(null);

  // Router form state
  const [department, setDepartment] = useState("growth_sales");
  const [sopId, setSopId] = useState("SOP-SALES-004");
  const [title, setTitle] = useState("Yeni B2B kurumsal teklif ve sözleşme taslağı");
  const [financialImpact, setFinancialImpact] = useState(42000);
  const [externalComm, setExternalComm] = useState(true);
  const [ambiguity, setAmbiguity] = useState(0.25);
  const [submitting, setSubmitting] = useState(false);

  // SOP Studio state
  const [sopYaml, setSopYaml] = useState(DEFAULT_SOP_YAML);
  const [sopResult, setSopResult] = useState<{ valid: boolean; message: string } | null>(null);

  // Audit playground state
  const [auditText, setAuditText] = useState(
    "Merhaba, Büyüme Paketimiz için 15 gün vadeli yıllık teklif taslağımızı paylaşıyoruz."
  );
  const [auditResult, setAuditResult] = useState<{
    passed: boolean;
    score: number;
    violations: string[];
  } | null>(null);

  const refreshData = useCallback(async () => {
    try {
      const [orgRes, tasksRes, telRes] = await Promise.all([
        fetch(`${ORCHESTRATOR_URL}/api/v1/organization`),
        fetch(`${ORCHESTRATOR_URL}/api/v1/tasks`),
        fetch(`${ORCHESTRATOR_URL}/api/v1/telemetry`),
      ]);
      if (orgRes.ok && tasksRes.ok && telRes.ok) {
        setOrg(await orgRes.json());
        setTasks(await tasksRes.json());
        setTelemetry(await telRes.json());
        setBackendConnected(true);
        return;
      }
    } catch {
      // Standalone demo mode fallback
    }
    setBackendConnected(false);
  }, []);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  const computedTelemetry: TelemetryData = useMemo(() => {
    if (telemetry) return telemetry;
    const total = tasks.length;
    const autonomous = tasks.filter((t) => t.decision === "autonomous_execute").length;
    const pending = tasks.filter(
      (t) => t.status === "awaiting_human_approval" || t.status === "assigned_to_human_lead"
    ).length;
    const approved = tasks.filter((t) => t.status === "approved_and_executed").length;
    const spend = Number(
      tasks.reduce((acc, t) => acc + t.estimated_llm_cost_usd, 0).toFixed(3)
    );
    const budget = org.governance.daily_llm_budget_usd || 25;
    const rate = total ? Number(((autonomous / total) * 100).toFixed(1)) : 0;
    const totalAgents = org.departments.reduce((acc, d) => acc + d.agents.length, 0);

    const byDept: TelemetryData["by_department"] = {};
    for (const d of org.departments) {
      const dTasks = tasks.filter((t) => t.department === d.id);
      byDept[d.id] = {
        label: d.label,
        total_tasks: dTasks.length,
        autonomous_tasks: dTasks.filter((t) => t.decision === "autonomous_execute").length,
        pending_approvals: dTasks.filter(
          (t) => t.status === "awaiting_human_approval" || t.status === "assigned_to_human_lead"
        ).length,
        spend_usd: Number(dTasks.reduce((a, b) => a + b.estimated_llm_cost_usd, 0).toFixed(3)),
        budget_usd: d.daily_budget_usd,
      };
    }

    return {
      organization_name: org.organization.name,
      human_headcount: org.organization.headcount_human,
      total_agents: totalAgents,
      total_tasks: total,
      autonomous_tasks: autonomous,
      pending_approvals: pending,
      approved_tasks: approved,
      revision_requested_tasks: tasks.filter((t) => t.status === "revision_requested").length,
      autonomy_rate_pct: rate,
      estimated_hours_saved: Number((autonomous * 2.5 + approved * 1.5).toFixed(1)),
      leverage_ratio: Number((1 + totalAgents * 0.55 + (rate / 100) * 1.5).toFixed(2)),
      daily_llm_spend_usd: spend,
      daily_llm_budget_usd: budget,
      budget_utilization_pct: Number(((spend / budget) * 100).toFixed(1)),
      by_department: byDept,
    };
  }, [telemetry, tasks, org]);

  const pendingTasks = useMemo(
    () =>
      tasks.filter(
        (t) => t.status === "awaiting_human_approval" || t.status === "assigned_to_human_lead"
      ),
    [tasks]
  );

  const selectedDeptPolicy = org.departments.find((d) => d.id === department) || org.departments[0];
  const previewRiskScore = useMemo(() => {
    const limit = Math.max(selectedDeptPolicy?.financial_approval_limit_try || 25000, 1);
    const fin = Math.min(financialImpact / limit, 1) * 0.45;
    const ext = externalComm ? 0.25 : 0;
    const amb = ambiguity * 0.3;
    return Number(Math.min(fin + ext + amb, 1).toFixed(3));
  }, [selectedDeptPolicy, financialImpact, externalComm, ambiguity]);

  async function handleRouteTask(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (backendConnected) {
        const res = await fetch(`${ORCHESTRATOR_URL}/api/v1/tasks/route`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            sop_id: sopId,
            department,
            title,
            estimated_financial_impact_try: financialImpact,
            external_communication: externalComm,
            ambiguity_score: ambiguity,
            estimated_llm_cost_usd: 0.28,
          }),
        });
        if (res.ok) {
          await refreshData();
          setActiveTab("overview");
          return;
        }
      }
      // Local fallback execution
      const threshold = selectedDeptPolicy?.autonomy_threshold ?? 0.35;
      const lead = selectedDeptPolicy?.human_leads?.[0] ?? "@lead";
      const agent = selectedDeptPolicy?.agents?.[0]?.id ?? "agent";
      const decision =
        previewRiskScore < threshold && !externalComm
          ? "autonomous_execute"
          : previewRiskScore < 0.7
            ? "audit_then_approve"
            : "human_lead_required";
      const newTask: TaskRecord = {
        task_id: `TSK-${Math.random().toString(16).slice(2, 8).toUpperCase()}`,
        sop_id: sopId,
        department,
        title,
        risk_score: previewRiskScore,
        decision,
        assigned_actor:
          decision === "autonomous_execute"
            ? `agent:${agent}`
            : decision === "audit_then_approve"
              ? `agent:${agent} -> human:${lead}`
              : `human:${lead}`,
        status:
          decision === "autonomous_execute"
            ? "running_autonomous"
            : decision === "audit_then_approve"
              ? "awaiting_human_approval"
              : "assigned_to_human_lead",
        created_at: new Date().toISOString(),
        estimated_financial_impact_try: financialImpact,
        external_communication: externalComm,
        estimated_llm_cost_usd: 0.28,
        audit_passed: true,
        audit_notes: [`Risk skoru: ${previewRiskScore} (Eşik: ${threshold})`, `Karar: ${decision}`],
      };
      setTasks((prev) => [newTask, ...prev]);
      setActiveTab(decision === "autonomous_execute" ? "overview" : "approvals");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleApproval(taskId: string, approved: boolean) {
    if (backendConnected) {
      const res = await fetch(`${ORCHESTRATOR_URL}/api/v1/approvals/${taskId}/decide`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          approved,
          reviewer: "@bahattinyunus",
          note: approved ? "KadroOS Panel üzerinden onaylandı" : "Revizyon istendi",
        }),
      });
      if (res.ok) {
        await refreshData();
        return;
      }
    }
    setTasks((prev) =>
      prev.map((t) =>
        t.task_id === taskId
          ? {
              ...t,
              status: approved ? "approved_and_executed" : "revision_requested",
              audit_notes: [
                ...t.audit_notes,
                approved ? "@bahattinyunus tarafından onaylandı." : "@bahattinyunus revizyon istedi.",
              ],
            }
          : t
      )
    );
  }

  async function handleValidateSop() {
    if (backendConnected) {
      try {
        const res = await fetch(`${ORCHESTRATOR_URL}/api/v1/sops/validate`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ yaml_content: sopYaml }),
        });
        if (res.ok) {
          const data = await res.json();
          setSopResult({
            valid: data.valid,
            message: data.valid
              ? `Geçerli SOP (${data.sop_id}) — ${data.step_count} iş adımı doğrulandı.`
              : data.errors.join(" | "),
          });
          return;
        }
      } catch {
        // fallback below
      }
    }
    const ok = sopYaml.includes("sop_id:") && sopYaml.includes("steps:");
    setSopResult({
      valid: ok,
      message: ok
        ? "Yerel doğrulama başarılı: sop_id ve steps alanları mevcut."
        : "Eksik alan: sop_id ve steps zorunludur.",
    });
  }

  async function handleRunAudit() {
    try {
      const res = await fetch(`${AUDIT_URL}/api/v1/audit/evaluate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          department: "growth_sales",
          content: auditText,
          external_communication: true,
        }),
      });
      if (res.ok) {
        setAuditResult(await res.json());
        return;
      }
    } catch {
      // local mirror check
    }
    const violations: string[] = [];
    if (auditText.toLowerCase().includes("%100 garanti")) {
      violations.push("Yasaklı marka ifadesi: '%100 garanti'");
    }
    if (/%\s*(1[1-9]|[2-9]\d)\s*indirim/i.test(auditText)) {
      violations.push("Yetkisiz indirim oranı (>%10)");
    }
    if (/\b[1-9]\d{10}\b/.test(auditText)) {
      violations.push("KVKK ihlali: 11 haneli TCKN tespit edildi");
    }
    setAuditResult({
      passed: violations.length === 0,
      score: Math.max(0, Number((1 - violations.length * 0.35).toFixed(2))),
      violations,
    });
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="mb-8 flex flex-col justify-between gap-4 border-b border-slate-800 pb-6 md:flex-row md:items-center">
        <div>
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30">
              <Gauge className="h-5 w-5" />
            </span>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-white">
                KadroOS Control Plane
              </h1>
              <p className="text-sm text-slate-400">
                {computedTelemetry.organization_name} · 10–15 Kişilik Hibrit Takım İşletim Sistemi
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span
            className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ring-1 ${
              backendConnected
                ? "bg-emerald-500/10 text-emerald-300 ring-emerald-500/30"
                : "bg-amber-500/10 text-amber-300 ring-amber-500/30"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                backendConnected ? "bg-emerald-400" : "bg-amber-400"
              }`}
            />
            {backendConnected ? "Canlı Orchestrator API Bağlı" : "İnteraktif Demo Modu"}
          </span>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="mb-8 flex flex-wrap gap-2">
        {[
          { id: "overview", label: "Leverage & FinOps", icon: Activity },
          { id: "router", label: "Hibrit Görev Yönlendirici", icon: Send },
          {
            id: "approvals",
            label: `Onay Merkezi (${pendingTasks.length})`,
            icon: ShieldAlert,
          },
          { id: "sop", label: "SOP & Niyet Stüdyosu", icon: FileCode2 },
          { id: "org", label: "Organizasyon & Denetim", icon: Users },
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id as TabKey)}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition ${
              activeTab === id
                ? "bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20"
                : "bg-surface-900 text-slate-300 ring-1 ring-slate-800 hover:bg-surface-800"
            }`}
          >
            <Icon className="h-4 w-4" />
            {label}
          </button>
        ))}
      </nav>

      {/* TAB 1: OVERVIEW & FINOPS */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <KpiCard
              label="Kaldıraç Katsayısı"
              value={`${computedTelemetry.leverage_ratio}x`}
              sub={`${computedTelemetry.human_headcount} İnsan + ${computedTelemetry.total_agents} Ajan`}
              accent="text-emerald-400"
            />
            <KpiCard
              label="Otonomi Oranı"
              value={`%${computedTelemetry.autonomy_rate_pct}`}
              sub={`${computedTelemetry.autonomous_tasks} / ${computedTelemetry.total_tasks} görev otonom`}
              accent="text-sky-400"
            />
            <KpiCard
              label="Kazanılan İnsan Saati"
              value={`${computedTelemetry.estimated_hours_saved} sa`}
              sub={`${computedTelemetry.pending_approvals} görev onay bekliyor`}
              accent="text-purple-400"
            />
            <KpiCard
              label="Günlük AI FinOps Bütçesi"
              value={`$${computedTelemetry.daily_llm_spend_usd} / $${computedTelemetry.daily_llm_budget_usd}`}
              sub={`Kullanım: %${computedTelemetry.budget_utilization_pct}`}
              accent="text-amber-400"
            />
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="rounded-xl bg-surface-900 p-5 ring-1 ring-slate-800 lg:col-span-2">
              <h2 className="mb-4 text-base font-semibold text-white">
                Canlı Görev ve Yönlendirme Akışı
              </h2>
              <div className="space-y-3">
                {tasks.map((t) => (
                  <div
                    key={t.task_id}
                    className="flex flex-col justify-between gap-2 rounded-lg bg-surface-800/70 p-4 ring-1 ring-slate-700/60 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <span className="font-mono text-emerald-400">{t.task_id}</span>
                        <span>·</span>
                        <span>{t.sop_id}</span>
                        <span>·</span>
                        <span>{t.department}</span>
                      </div>
                      <p className="mt-1 text-sm font-medium text-white">{t.title}</p>
                      <p className="mt-1 text-xs text-slate-400">Aktör: {t.assigned_actor}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="rounded-md bg-slate-900 px-2.5 py-1 text-xs font-mono text-slate-300">
                        Risk: {t.risk_score}
                      </span>
                      <StatusBadge status={t.status} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-surface-900 p-5 ring-1 ring-slate-800">
              <h2 className="mb-4 text-base font-semibold text-white">
                Departman Bütçe & Kapasite
              </h2>
              <div className="space-y-4">
                {Object.entries(computedTelemetry.by_department).map(([id, d]) => {
                  const pct = Math.min(100, Math.round((d.spend_usd / Math.max(d.budget_usd, 1)) * 100));
                  return (
                    <div key={id} className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="font-medium text-slate-200">{d.label}</span>
                        <span className="text-slate-400">
                          ${d.spend_usd} / ${d.budget_usd}
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-surface-800">
                        <div
                          className="h-full rounded-full bg-emerald-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-[11px] text-slate-400">
                        <span>{d.total_tasks} görev ({d.autonomous_tasks} otonom)</span>
                        <span>{d.pending_approvals} onayda</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: HYBRID WORK ROUTER */}
      {activeTab === "router" && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <form
            onSubmit={handleRouteTask}
            className="space-y-4 rounded-xl bg-surface-900 p-6 ring-1 ring-slate-800 lg:col-span-2"
          >
            <h2 className="text-lg font-semibold text-white">Yeni Görev Yönlendir (Hybrid Router)</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs text-slate-400">Departman</label>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full rounded-lg bg-surface-800 px-3 py-2 text-sm text-white ring-1 ring-slate-700"
                >
                  {org.departments.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs text-slate-400">SOP Kodu</label>
                <input
                  value={sopId}
                  onChange={(e) => setSopId(e.target.value)}
                  className="w-full rounded-lg bg-surface-800 px-3 py-2 text-sm text-white ring-1 ring-slate-700"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs text-slate-400">Görev Başlığı</label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full rounded-lg bg-surface-800 px-3 py-2 text-sm text-white ring-1 ring-slate-700"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs text-slate-400">
                  Tahmini Finansal Etki (TRY)
                </label>
                <input
                  type="number"
                  min={0}
                  value={financialImpact}
                  onChange={(e) => setFinancialImpact(Number(e.target.value))}
                  className="w-full rounded-lg bg-surface-800 px-3 py-2 text-sm text-white ring-1 ring-slate-700"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-slate-400">
                  Belirsizlik Skoru: {ambiguity}
                </label>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={ambiguity}
                  onChange={(e) => setAmbiguity(Number(e.target.value))}
                  className="mt-2 w-full accent-emerald-500"
                />
              </div>
            </div>

            <label className="flex items-center gap-3 text-sm text-slate-300">
              <input
                type="checkbox"
                checked={externalComm}
                onChange={(e) => setExternalComm(e.target.checked)}
                className="h-4 w-4 rounded accent-emerald-500"
              />
              Çıktı şirket dışındaki bir müşteriye veya kuruma gönderilecek (Dış İletişim +0.25 risk)
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-emerald-400 disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
              {submitting ? "Yönlendiriliyor..." : "Riski Hesapla ve Yönlendir"}
            </button>
          </form>

          <div className="rounded-xl bg-surface-900 p-6 ring-1 ring-slate-800">
            <h3 className="text-sm font-semibold text-slate-300">Canlı Risk Simülasyonu</h3>
            <p className="mt-4 text-4xl font-bold text-white">{previewRiskScore}</p>
            <p className="mt-1 text-xs text-slate-400">
              Departman otonomi eşiği: {selectedDeptPolicy?.autonomy_threshold} · Finansal limit:{" "}
              {selectedDeptPolicy?.financial_approval_limit_try?.toLocaleString("tr-TR")} TRY
            </p>
            <div className="mt-5 rounded-lg bg-surface-800 p-4 text-xs text-slate-300">
              {previewRiskScore < (selectedDeptPolicy?.autonomy_threshold ?? 0.35) && !externalComm
                ? "Otonom Ajan Yürütmesi: İnsan onayı beklemeden doğrudan ilgili departman ajanına atanacak."
                : previewRiskScore < 0.7
                  ? "Denetimli Otonom: Ajan taslağı üretecek, Audit Gatekeeper sonrası birim lideri onayına düşecek."
                  : "İnsan Lider Zorunlu: Yüksek risk nedeniyle doğrudan insan birim liderine atanacak."}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: HUMAN APPROVAL HUB */}
      {activeTab === "approvals" && (
        <div className="space-y-4">
          {pendingTasks.length === 0 ? (
            <div className="rounded-xl bg-surface-900 p-10 text-center ring-1 ring-slate-800">
              <ShieldCheck className="mx-auto h-10 w-10 text-emerald-400" />
              <p className="mt-3 text-sm text-slate-300">Onay bekleyen kritik görev bulunmuyor.</p>
            </div>
          ) : (
            pendingTasks.map((t) => (
              <div
                key={t.task_id}
                className="rounded-xl bg-surface-900 p-5 ring-1 ring-amber-500/30"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-amber-300">
                      <span className="font-mono">{t.task_id}</span>
                      <span>·</span>
                      <span>{t.department}</span>
                      <span>·</span>
                      <span>Risk Skoru: {t.risk_score}</span>
                    </div>
                    <h3 className="mt-1 text-base font-semibold text-white">{t.title}</h3>
                    <p className="mt-1 text-xs text-slate-400">
                      Finansal Etki: {t.estimated_financial_impact_try.toLocaleString("tr-TR")} TRY ·
                      Atanan: {t.assigned_actor}
                    </p>
                    <ul className="mt-3 space-y-1 text-xs text-slate-300">
                      {t.audit_notes.map((n, i) => (
                        <li key={i}>• {n}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleApproval(t.task_id, true)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      Onayla
                    </button>
                    <button
                      onClick={() => handleApproval(t.task_id, false)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-rose-500/20 px-3.5 py-2 text-xs font-semibold text-rose-300 ring-1 ring-rose-500/40 hover:bg-rose-500/30"
                    >
                      <XCircle className="h-4 w-4" />
                      Revizyon İste
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 4: SOP & INTENT STUDIO */}
      {activeTab === "sop" && (
        <div className="space-y-4 rounded-xl bg-surface-900 p-6 ring-1 ring-slate-800">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-white">SOP & Intent Studio (`SOP.yaml`)</h2>
              <p className="text-xs text-slate-400">
                Departman iş akışlarını makine okunabilir şartnamelere dönüştürün ve doğrulayın.
              </p>
            </div>
            <button
              onClick={handleValidateSop}
              className="rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400"
            >
              SOP Şartnamesini Doğrula
            </button>
          </div>
          <textarea
            value={sopYaml}
            onChange={(e) => setSopYaml(e.target.value)}
            rows={16}
            className="w-full rounded-lg bg-surface-950 p-4 font-mono text-xs text-emerald-300 ring-1 ring-slate-700"
          />
          {sopResult && (
            <div
              className={`rounded-lg p-3 text-xs font-medium ${
                sopResult.valid
                  ? "bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/30"
                  : "bg-rose-500/15 text-rose-300 ring-1 ring-rose-500/30"
              }`}
            >
              {sopResult.message}
            </div>
          )}
        </div>
      )}

      {/* TAB 5: ORG TOPOLOGY & AUDIT GATEKEEPER */}
      {activeTab === "org" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {org.departments.map((d) => (
              <div key={d.id} className="rounded-xl bg-surface-900 p-5 ring-1 ring-slate-800">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-white">{d.label}</h3>
                  <span className="rounded bg-surface-800 px-2 py-0.5 text-xs text-emerald-400">
                    Eşik: {d.autonomy_threshold}
                  </span>
                </div>
                <p className="mt-2 text-xs text-slate-400">
                  İnsan Liderler: {d.human_leads.join(", ")}
                </p>
                <div className="mt-3 space-y-2">
                  {d.agents.map((a) => (
                    <div
                      key={a.id}
                      className="flex items-center justify-between rounded-lg bg-surface-800/80 px-3 py-2 text-xs"
                    >
                      <span className="flex items-center gap-2 text-slate-200">
                        <Bot className="h-3.5 w-3.5 text-sky-400" />
                        {a.role}
                      </span>
                      <span className="font-mono text-[11px] text-slate-400">{a.max_autonomy}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-surface-900 p-6 ring-1 ring-slate-800">
            <h3 className="text-base font-semibold text-white">
              Audit Gatekeeper Test Alanı (Marka Dili, İndirim & KVKK)
            </h3>
            <textarea
              value={auditText}
              onChange={(e) => setAuditText(e.target.value)}
              rows={3}
              className="mt-3 w-full rounded-lg bg-surface-950 p-3 text-sm text-slate-200 ring-1 ring-slate-700"
            />
            <button
              onClick={handleRunAudit}
              className="mt-3 rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400"
            >
              Politika Denetimini Çalıştır
            </button>
            {auditResult && (
              <div className="mt-4 rounded-lg bg-surface-800 p-4 text-xs">
                <p className={auditResult.passed ? "text-emerald-400" : "text-rose-400"}>
                  Durum: {auditResult.passed ? "GEÇTİ" : "ENGELLENDİ"} · Skor: {auditResult.score}
                </p>
                {auditResult.violations.length > 0 && (
                  <ul className="mt-2 space-y-1 text-rose-300">
                    {auditResult.violations.map((v, i) => (
                      <li key={i}>• {v}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function KpiCard({
  label,
  value,
  sub,
  accent,
}: {
  label: string;
  value: string;
  sub: string;
  accent: string;
}) {
  return (
    <div className="rounded-xl bg-surface-900 p-5 ring-1 ring-slate-800">
      <p className="text-xs font-medium text-slate-400">{label}</p>
      <p className={`mt-2 text-2xl font-bold ${accent}`}>{value}</p>
      <p className="mt-1 text-xs text-slate-400">{sub}</p>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    running_autonomous: "bg-emerald-500/15 text-emerald-300 ring-emerald-500/30",
    approved_and_executed: "bg-sky-500/15 text-sky-300 ring-sky-500/30",
    awaiting_human_approval: "bg-amber-500/15 text-amber-300 ring-amber-500/30",
    assigned_to_human_lead: "bg-orange-500/15 text-orange-300 ring-orange-500/30",
    revision_requested: "bg-rose-500/15 text-rose-300 ring-rose-500/30",
  };
  return (
    <span
      className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ring-1 ${
        styles[status] || "bg-slate-700 text-slate-200 ring-slate-600"
      }`}
    >
      {status}
    </span>
  );
}
