from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_brain_health_and_context_search() -> None:
    res = client.get("/health")
    assert res.status_code == 200
    assert res.json()["documents"] >= 1

    search = client.post("/api/v1/search", json={"query": "indirim vade fiyat", "department": "growth_sales"})
    assert search.status_code == 200
    assert len(search.json()) >= 1


def test_department_isolation() -> None:
    create = client.post(
        "/api/v1/documents",
        json={
            "title": "Yönetim Kurulu Nakit Planı",
            "department_scope": ["finance_legal"],
            "tags": ["confidential", "cashflow"],
            "content": "Q4 nakit rezervi ve bordro dağıtım tablosu.",
        },
    )
    assert create.status_code == 200

    sales_search = client.post(
        "/api/v1/search", json={"query": "bordro nakit rezervi", "department": "growth_sales"}
    )
    assert sales_search.status_code == 200
    assert all(h["title"] != "Yönetim Kurulu Nakit Planı" for h in sales_search.json())

    fin_search = client.post(
        "/api/v1/search", json={"query": "bordro nakit rezervi", "department": "finance_legal"}
    )
    assert fin_search.status_code == 200
    assert any(h["title"] == "Yönetim Kurulu Nakit Planı" for h in fin_search.json())
