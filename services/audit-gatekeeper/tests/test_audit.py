from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_clean_proposal_passes() -> None:
    res = client.post(
        "/api/v1/audit/evaluate",
        json={
            "department": "growth_sales",
            "content": "Merhaba, Büyüme Paketimiz için 15 gün vadeli yıllık teklif taslağımızı ekte paylaşıyoruz.",
            "external_communication": True,
        },
    )
    assert res.status_code == 200
    body = res.json()
    assert body["passed"] is True
    assert body["score"] == 1.0


def test_policy_violations_are_blocked() -> None:
    res = client.post(
        "/api/v1/audit/evaluate",
        json={
            "department": "growth_sales",
            "content": "Size %100 garanti veriyoruz ve %25 indirim yapıyoruz. TCKN: 12345678901",
            "external_communication": True,
        },
    )
    assert res.status_code == 200
    body = res.json()
    assert body["passed"] is False
    assert len(body["violations"]) == 3
