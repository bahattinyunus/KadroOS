# 10–15 Kişilik Takımlar İçin Departman ve Rol Topolojisi

10–15 kişilik AI-native bir şirkette görev dağılımı, insanların tekrarlayan icra işlerinden çekilip **strateji, ilişki, bağlam mimarisi ve kritik onay** rollerine geçmesi üzerine kuruludur.

## Departman Bazlı Hibrit Matris

| İş Birimi | İnsan Kadrosu | İnsan Birim Liderinin Sorumluluğu | Ajan Filosu | Varsayılan Otonomi Eşiği |
| :--- | :--- | :--- | :--- | :--- |
| **Liderlik ve Strateji** | 1 – 2 Kişi | Vizyon, sermaye tahsisi, ortaklıklar, yüksek riskli onaylar | `strategy-intel`, `kpi-synthesizer` | `0.25` |
| **Ürün ve Teknoloji** | 3 – 4 Kişi | Problem tanımı, mimari kararlar (ADR), güvenlik ve veri modeli | `spec-builder`, `coding-executor`, `qa-verifier` | `0.35` |
| **Büyüme, Pazarlama ve Satış** | 3 – 4 Kişi | Konumlandırma, stratejik müşteri görüşmeleri, anlaşma kapatma | `lead-researcher`, `proposal-drafter`, `content-ops` | `0.40` |
| **Operasyon ve Müşteri Deneyimi** | 2 – 3 Kişi | Süreç tasarımı, kriz çözümü, SLA ve hizmet kalitesi | `tier1-support`, `refund-escalator`, `onboarding-bot` | `0.30` |
| **Finans, Hukuk ve İdari İşler** | 1 – 2 Kişi | Nakit akışı, bütçe onayı, sözleşme müzakeresi, KVKK/uyum | `finops-auditor`, `contract-reviewer` | `0.20` |

## Risk Tabanlı Yetkilendirme Kademeleri (Autonomy Tiers)

### Kademe 1: Tam Otonom (`autonomous_execute`)
- **Koşul:** `risk_score < department.autonomy_threshold` ve `external_communication == false`.
- **Örnekler:** İç KPI özetleri, CRM lead zenginleştirme, birim test üretimi, rutin iç raporlar.
- **İnsan Müdahalesi:** Yok; yalnızca günlük özet logunda görünür.

### Kademe 2: Denetimli Otonom (`audit_then_approve`)
- **Koşul:** Risk skoru departman eşiğinin üzerinde veya çıktı şirket dışına gidecek (`risk_score < 0.70`).
- **Örnekler:** Müşteriye gidecek teklif taslağı, sosyal medya/blog yayını, üretim kodu PR'ı.
- **İnsan Müdahalesi:** Önce *Audit Gatekeeper* otomatik kalite/marka/hukuk kontrolü yapar; ardından insan birim lideri *Approval Hub* üzerinden tek tıkla onaylar veya revizyon ister.

### Kademe 3: İnsan Liderliğinde (`human_lead_required`)
- **Koşul:** `risk_score >= 0.70` (yüksek finansal etki, yüksek belirsizlik veya kritik dış taahhüt).
- **Örnekler:** 50.000 TRY üzeri özel sözleşmeler, fiyatlandırma değişikliği, veri şeması migrasyonu, hukuki ihtilaf yanıtları.
- **İnsan Müdahalesi:** Görev doğrudan ilgili insan liderin sorumluluğuna atanır; ajan yalnızca araştırma ve taslak desteği verir.
