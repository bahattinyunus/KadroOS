# Modül 3: Departmanlar Arası Çoklu Ajan Orkestrasyonu (Hafta 4 Ortası–6)

## Amaç
Tekil chatbot kullanımından çıkıp satıştan operasyona, üründen finansa uzanan ve birbirini tetikleyen uçtan uca hibrit iş akışları kurmak.

## Temel Kavramlar
1. **Rol Ayrımı (Planner / Executor / Auditor):**
   - **Planlayıcı (Planner):** Gelen talebi alt adımlara böler ve gerekli bağlamı belirler.
   - **Uygulayıcı (Executor):** Taslağı, kodu, teklifi veya yanıtı üretir.
   - **Denetleyici (Auditor):** Çıktıyı şirket politikalarına ve `SOP.yaml` kabul kriterlerine göre denetler.
2. **Departmanlar Arası Devir (Handoff):** `growth_sales` departmanında onaylanan bir teklif otomatik olarak `finance_legal` (fatura/sözleşme) ve `operations_support` (müşteri onboarding) akışlarını tetikler.
3. **Dayanıklı Durum Yönetimi:** İnsan liderin bir teklifi onaylaması 14 saat sürebilir; iş akışı durumu kaybetmeden bekler ve onay geldiği anda kaldığı yerden devam eder.

## Uygulama Atölyesi
- En az iki departmanı birbirine bağlayan bir uçtan uca akış (ör. *Inbound Lead → Lead Araştırma → Teklif Taslağı → İnsan Onayı → Onboarding Görevi*) `services/orchestrator` üzerinde test edilir.
