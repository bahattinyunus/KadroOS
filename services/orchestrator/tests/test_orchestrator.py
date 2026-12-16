from fastapi.testclient import TestClient
from app.main import TASKS_DB, RoutingDecision, app

client = TestClient(app)


def setup_function() -> None:
    TASKS_DB.clear()


def test_health_and_organization() -> None:
    res = client.get("/health")
    assert res.status_code == 200
    assert res.json()["status"] == "ok"

    org = client.get("/api/v1/organization")
    assert org.status_code == 200
    data = org.json()
    assert data["organization"]["tier"] == "core_team_10_15"
    assert len(data["departments"]) >= 4


def test_autonomous_routing_for_low_risk_internal_task() -> None:
    res = client.post(
        "/api/v1/tasks/route",
        json={
            "sop_id": "SOP-SALES-001",
            "department": "growth_sales",
            "title": "İç CRM kayıt zenginleştirme",
            "estimated_financial_impact_try": 0,
            "external_communication": False,
            "ambiguity_score": 0.1,
        },
    )
    assert res.status_code == 200
    body = res.json()
    assert body["decision"] == RoutingDecision.AUTONOMOUS_EXECUTE.value
    assert body["status"] == "running_autonomous"


def test_high_risk_external_task_routes_to_human_approval_and_decides() -> None:
    res = client.post(
        "/api/v1/tasks/route",
        json={
            "sop_id": "SOP-SALES-004",
            "department": "growth_sales",
            "title": "Kurumsal 80.000 TRY teklif",
            "estimated_financial_impact_try": 80000,
            "external_communication": True,
            "ambiguity_score": 0.3,
        },
    )
    assert res.status_code == 200
    task = res.json()
    assert task["decision"] == RoutingDecision.HUMAN_LEAD_REQUIRED.value

    pending = client.get("/api/v1/approvals/pending")
    assert pending.status_code == 200
    assert len(pending.json()) == 1

    decided = client.post(
        f"/api/v1/approvals/{task['task_id']}/decide",
        json={"approved": True, "reviewer": "@mert_sales", "note": "Fiyat uygun"},
    )
    assert decided.status_code == 200
    assert decided.json()["status"] == "approved_and_executed"


def test_sop_validation() -> None:
    valid_yaml = """
sop_id: SOP-TEST-01
title: Test SOP
department: growth_sales
owner: "@mert_sales"
steps:
  - step: 1
    agent: lead-researcher
    action: Test adımı
"""
    res = client.post("/api/v1/sops/validate", json={"yaml_content": valid_yaml})
    assert res.status_code == 200
    assert res.json()["valid"] is True
    assert res.json()["step_count"] == 1
