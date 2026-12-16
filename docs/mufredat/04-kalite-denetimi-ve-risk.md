# Modül 4: Kalite Denetimi, Halüsinasyon Kontrolü ve Risk Yönetişimi (Hafta 7)

## Amaç
Ajanların ürettiği çıktıların insan liderleri yormadan otomatik denetlenmesini ve yalnızca gerçekten kritik kararların insan onay kuyruğuna (Approval Hub) düşmesini sağlamak.

## Risk Skorlama Formülü
KadroOS Orkestratörü her görevi 0.0 – 1.0 arasında puanlar:
- **Finansal Etki (%45 ağırlık):** Tahmini tutarın departman finansal onay limitine oranı.
- **Dış İletişim Hassasiyeti (%25 ağırlık):** Çıktı şirket dışındaki bir müşteriye, tedarikçiye veya kamuoyuna gidecekse eklenir.
- **Belirsizlik Skoru (%30 ağırlık):** Görevin şartname netliği (0: tamamen deterministik, 1: yüksek belirsizlik).

## Yönlendirme Kuralları
- `risk_score < autonomy_threshold` ve `external_communication == false` → **Tam Otonom Yürütme**
- `risk_score < 0.70` → **Önce Audit Gatekeeper, Sonra İnsan Onayı**
- `risk_score >= 0.70` → **Doğrudan İnsan Birim Liderine Atama**

## Uygulama Atölyesi
- `services/audit-gatekeeper` üzerinde şirket yasaklı kelimeleri, indirim kuralları ve KVKK maskeleme denetimleri test edilir.
- Her departman lideri `kadro.config.yaml` dosyasındaki `autonomy_threshold` ve `financial_approval_limit_try` eşiklerini kalibre eder.
