"""Configuration and SOP loader for KadroOS Orchestrator."""

import os
from pathlib import Path
from typing import Any, Dict, List
import yaml

REPO_ROOT = Path(__file__).resolve().parents[3]


def _default_config() -> Dict[str, Any]:
    return {
        "version": "1.0",
        "organization": {
            "name": "Ornek Teknoloji ve Ticaret A.S.",
            "tier": "core_team_10_15",
            "headcount_human": 12,
        },
        "departments": {
            "growth_sales": {
                "label": "Büyüme, Pazarlama ve Satış",
                "human_leads": ["@selin_growth", "@mert_sales"],
                "autonomy_threshold": 0.40,
                "financial_approval_limit_try": 50000.0,
                "daily_budget_usd": 7.0,
                "agents": [
                    {"id": "lead-researcher", "role": "B2B Müşteri İstihbarat Ajanı", "max_autonomy": "full"},
                    {"id": "proposal-drafter", "role": "Teklif Hazırlama Ajanı", "max_autonomy": "approval_required"},
                ],
            },
            "operations_support": {
                "label": "Operasyon ve Müşteri Deneyimi",
                "human_leads": ["@ayse_ops"],
                "autonomy_threshold": 0.30,
                "financial_approval_limit_try": 10000.0,
                "daily_budget_usd": 4.5,
                "agents": [
                    {"id": "tier1-support", "role": "Müşteri Destek Ajanı", "max_autonomy": "full"},
                ],
            },
            "product_tech": {
                "label": "Ürün ve Teknoloji",
                "human_leads": ["@bahattinyunus", "@can_architect"],
                "autonomy_threshold": 0.35,
                "financial_approval_limit_try": 25000.0,
                "daily_budget_usd": 6.0,
                "agents": [
                    {"id": "spec-builder", "role": "Şartname Ajanı", "max_autonomy": "full"},
                    {"id": "coding-executor", "role": "Geliştirme ve PR Ajanı", "max_autonomy": "eval_gated"},
                ],
            },
            "finance_legal": {
                "label": "Finans, Hukuk ve İdari İşler",
                "human_leads": ["@elif_finance"],
                "autonomy_threshold": 0.20,
                "financial_approval_limit_try": 15000.0,
                "daily_budget_usd": 2.5,
                "agents": [
                    {"id": "finops-auditor", "role": "FinOps ve Fatura Denetim Ajanı", "max_autonomy": "approval_required"},
                ],
            },
        },
        "governance": {
            "daily_llm_budget_usd": 25.0,
            "audit_log_retention_days": 365,
            "require_audit_before_external": True,
        },
    }


def load_kadro_config() -> Dict[str, Any]:
    env_path = os.getenv("KADRO_CONFIG_PATH")
    candidates = [
        Path(env_path) if env_path else None,
        Path("/app/kadro.config.yaml"),
        REPO_ROOT / "kadro.config.yaml",
    ]
    for path in candidates:
        if path and path.exists():
            with path.open("r", encoding="utf-8") as f:
                data = yaml.safe_load(f)
                if isinstance(data, dict) and "departments" in data:
                    return data
    return _default_config()


def load_sops() -> List[Dict[str, Any]]:
    env_dir = os.getenv("SOPS_DIR")
    candidates = [
        Path(env_dir) if env_dir else None,
        Path("/app/sops"),
        REPO_ROOT / "docs" / "sablonlar",
    ]
    sops: List[Dict[str, Any]] = []
    for folder in candidates:
        if folder and folder.exists():
            for yml in sorted(folder.glob("SOP*.yaml")):
                with yml.open("r", encoding="utf-8") as f:
                    parsed = yaml.safe_load(f)
                    if isinstance(parsed, dict) and "sop_id" in parsed:
                        sops.append(parsed)
            if sops:
                break
    return sops
