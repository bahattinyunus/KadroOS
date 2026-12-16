# Detaylı Rakip Analizi ve Açık Kaynak Ekosistem Haritası (2026)

Bu doküman, **KadroOS**'un 10–15 kişilik hibrit (İnsan + AI Ajan) takımlar için konumlandırmasını doğrulamak amacıyla **ticari rakipleri**, **geleneksel büyüme metodolojilerini** ve **en yakın açık kaynak depoları** fiyatlandırma, mimari, lisans ve özellik bazında karşılaştırır.

---

## 1. Saha Gerçekliği: Neden Kontrol Düzlemi Zorunlu?

2025–2026 kurumsal AI ajan saha verileri, pazarın neden tekil ajanlardan **yönetişim ve kontrol düzlemlerine (Control Planes)** kaydığını net biçimde göstermektedir:

- **İnsan Onay Kapısı (HITL) Etkisi:** Ajanları insan onay kapısı olmadan doğrudan müşteriye veya üretim ortamına bağlayan kurumların **~%80'i** beklenmedik müşteri/üretim hatası yaşamaktadır. Risk bazlı onay kapısı kullananlarda bu oran **~%36**'ya düşmektedir.
- **Bütçe Kontrolsüzlüğü (AI FinOps):** Departman ve ajan bazlı sert bütçe tavanı (*hard budget cap*) tanımlamayan ekiplerin **~%60'ı** otonom döngüler nedeniyle öngörülen LLM maliyetini aşmaktadır.
- **BYOA (Bring-Your-Own-Agent) Gerçeği:** Şirketler tek bir kapalı ajan satıcısına kilitlenmek istememekte; Claude Code, Codex, OpenHands, Activepieces/n8n akışları ve yerel modellerini tek bir organizasyon şeması altında yönetmek istemektedir.

---

## 2. Ticari Rakipler ve Geleneksel Metodolojiler

### A. Doğrudan "AI İş Gücü / Dijital Çalışan" Platformları

| Rakip | Odak Ölçek | Fiyatlandırma Modeli (2026) | Güçlü Yönleri | 10–15 Kişilik Takımlardaki Eksikliği |
| :--- | :--- | :--- | :--- | :--- |
| **Relevance AI** | Büyüme & Ops Ekipleri | Pro ~$19–29/ay, Team ~$234–349/ay + **Actions** (~$80 / 1.000 aksiyon) ve **Vendor Credits** (~$20 / 10.000 kredi) | Güçlü low-code çoklu ajan kurgulayıcı (*Invent*), zengin entegrasyon ve ortak bilgi tabanı | Çift sayaçlı karmaşık fiyatlandırma hızla şişer; kapalı kaynaklıdır; insan + ajan organizasyon şeması ve dönüşüm müfredatı yoktur |
| **Lindy AI** | Solo & Küçük Ekipler | Aktif kullanıcı başı **$29.99–$49.99/ay** + havuz kredi (ek 1.000 kredi ~$10) | E-posta, takvim, Slack, sesli arama ve *computer-use* ile hızlı kişisel/ekip otomasyonu | Bireysel asistan odaklıdır; 10–15 kişilik çok departmanlı bir şirketin finansal risk eşiklerini ve onay matrisini işletim sistemi gibi yönetmez |
| **Sintra AI** | Solo Kurucu & Mikro Ajans | ~$15.60/ay (yıllık) – $48.50/ay (aylık); **aylık 250 kredi tavanı** (devretmez) | 12 hazır persona (Cassie, Penn, Seomi vb.) ve *Brain AI* ile sıfır kurulumla hızlı içerik üretimi | Gerçek bir 10–15 kişilik şirketin departmanlar arası veri akışı, CRM/ERP bağlantısı ve risk yönetişimi için fazla yüzeyseldir |
| **Beam AI** | Orta Ölçek & Kurumsal Ops | Ücretsiz (20 görev), Pro **$50/ay** (200 görev) → Scale/Enterprise **$3.990/ay**'a kadar görev hacmi bazlı | Fatura/PDF ayrıştırma, ERP mutabakatı, HITL doğrulama noktaları ve denetim izi | Görev hacmi arttıkça kademeler arası çok dik fiyat sıçramaları olur; ağırlıklı arka ofis belge otomasyonuna odaklanır |
| **Ema** | Fortune 1000 / Holding (250+) | Özel kurumsal sözleşme (yüksek yıllık lisans) | *EmaFusion™* (100+ LLM yönlendirme), sıkı RBAC, korumalı kod yürütme, İK/Finans/IT uçtan uca çalışanları | 10–15 kişilik çevik bir şirket için erişilemez maliyet, uzun satış/kurulum döngüsü |

### B. Geleneksel Büyüme Metodolojileri ve Koçluk (Kavramsal Rakipler)

| Rakip / Sistem | İş Modeli | Güçlü Yönleri | AI Çağında Eski Kalan Yönü |
| :--- | :--- | :--- | :--- |
| **Scaling Up (Rockefeller Habits 2.0) & ScaleUp Company (Global / Türkiye)** | Yönetici koçluğu, atölye, kurucu topluluğu (*ScaleUp Sessions*) | Kurucu tuzağını (*Founder's Dilemma*) teşhis etme; *Netlik, Yapı, Sonuç* ve *Sistem + Ritim* disiplini | Tamamen insan merkezli danışmanlıktır. "15 kişiyle dev operasyon" vizyonunu anlatır ancak işi fiilen icra edecek açık kaynaklı AI ajan işletim sistemini sunmaz |
| **EOS (Traction) / Ninety.io / Align** | Metodoloji + koltuk başı SaaS | Çeyreklik hedefler (*Rocks*), haftalık toplantı ritmi, sorumluluk şeması | İşi yalnızca insanların yaptığını varsayar; otonom ajanları kadroya dahil edemez, risk puanlayamaz |

### C. Tek Dikeyli AI Çalışanlar ve Klasik Proje Yönetimi

- **11x / Artisan (Satış), Sierra / Decagon (Destek), Cognition Devin (Yazılım):** Tek rolde derinleşirler ancak şirket içinde yeni veri siloları yaratırlar; satış ajanı operasyon ajanının ne yaptığını bilmez ve her departman için ayrı pahalı lisans gerekir.
- **ClickUp Brain, Notion AI, Motion, Linear:** Temel mimarileri *"işi insan yapar, yazılım takip eder"* mantığına dayanır; AI özellikleri mevcut ticket sistemine sonradan yamanmıştır.

---

## 3. Açık Kaynak Ekosistem Analizi ve `upstream/` Depoları

KadroOS'u sıfırdan ve izole geliştirmek yerine, açık kaynak ekosistemdeki en yakın kontrol düzlemleri ve orkestrasyon motorları **iki katmanda** sınıflandırılmıştır:

### Katman A — Doğrudan `upstream/` Altına Çekilen En Yakın 5 Referans Repo

Bu 5 repo, Git submodule olarak doğrudan [`upstream/`](../upstream/README.md) dizinine çekilmiştir:

| Repo | Stars (2026) | Lisans | Temel Yeteneği | KadroOS'a Katkısı / Ayrışma Noktamız |
| :--- | :--- | :--- | :--- | :--- |
| **`paperclipai/paperclip`** | ~122k | **MIT** | AI şirket kontrol düzlemi: organizasyon şeması, bütçe tavanı, hedef hizalaması ve *heartbeat* tabanlı BYOA (Claude Code, Codex, Cursor) orkestrasyonu | **En yakın kontrol düzlemi muadili.** MIT lisanslı olduğu için organizasyon şeması ve bütçe yönetişimi desenleri doğrudan referans alınır. **Farkımız:** Paperclip teknik kurucu/yazılım CLI odaklıdır; KadroOS satış, operasyon, finans dahil tüm departmanları ve 8 haftalık dönüşüm müfredatını kapsar. |
| **`humanlayer/agentcontrolplane`** | Yükselen | **Apache-2.0** | Dış döngü (*outer-loop*) ajanlar için asenkron İnsan Onay Kapısı (HITL) ve dağıtık ajan zamanlayıcı | **En yakın HITL onay motoru.** Uzun süren asenkron insan onay durakları ve araç çağrısı kesme desenleri KadroOS *Approval Hub* için doğrudan referanstır. |
| **`kortix-ai/suna`** | ~20.9k | **Elastic License 2.0** *(Sadece Referans!)* | *CompanyOS*: Git reposunda tutulan ajan yetenekleri, hafıza, bağlayıcılar ve izole bulut çalışma alanı | **En yakın Company-as-Code mimarisi.** *Not:* Elastic License 2.0 kaynak-açık (source-available) olduğundan kodu doğrudan MIT çekirdeğine kopyalanmaz; yalnızca mimari referans ve entegrasyon analizi için `upstream/` altında incelenir. |
| **`open-multi-agent/open-multi-agent`** | Yükselen | **MIT** | Self-hosted TypeScript çoklu ajan çalışma zamanı: DAG görev yönlendirme, açık insan onay kapıları ve çevrimdışı denetim panosu | **En yakın self-hosted takım çalışma zamanı.** MIT lisanslı DAG yönlendirme ve sıfır telemetrili yerel kontrol düzlemi desenleri KadroOS ile birebir uyumludur. |
| **`nrslib/takt`** | Yükselen | **MIT** | Bildirimsel YAML dosyalarıyla çoklu ajan koordinasyon topolojisi ve insan müdahale noktaları tanımlama | **En yakın YAML topoloji standardı.** KadroOS'un `SOP.yaml` ve `kadro.config.yaml` bildirimsel süreç tasarımını besler. |

### Katman B — Üretim Altyapısı ve Entegrasyon Motorları (Docker / SDK / MCP)

Bu depolar büyük monorepolar olduğu için kaynak kod kopyalamak yerine **Docker imajı, Python/TS SDK veya MCP sunucusu** üzerinden entegre edilir:

| Repo | Lisans | KadroOS İçindeki Rolü |
| :--- | :--- | :--- |
| `activepieces/activepieces` | MIT (Core) | 300+ SaaS (Slack, CRM, Gmail, Muhasebe) entegrasyonunu MCP sunucusu olarak dışarı açma |
| `temporalio/temporal` | MIT | Saatler/günler süren insan onay beklemelerinde durum kaybetmeyen dayanıklı iş akışı yürütmesi |
| `BerriAI/litellm` | MIT | Çoklu bulut (OpenAI, Anthropic, Gemini) + yerel (Ollama/vLLM) model yönlendirme ve FinOps bütçe sınırları |
| `letta-ai/letta` | Apache-2.0 | Uzun süreli, kendi kendini güncelleyen kurumsal hafıza (*Company Brain* v2) |
| `makeplane/plane` | AGPL-3.0 | Self-hosted proje ve görev takibi (MCP/Webhook ile çift yönlü entegrasyon) |
| `agno-agi/agno` | MPL-2.0 | Python tabanlı çoklu ajan yürütme ve MCP sunucu şablonları |

---

## 4. KadroOS'un 4 Asimetrik Avantajı

1. **10–15 Kişilik Net Ölçek Odağı:** Solo founder oyuncakları (Sintra) ile 500 kişilik holding yazılımları (Ema) arasındaki yüksek kaldıraçlı boşluğu doğrudan hedefler.
2. **Metodoloji + Çalışan Kontrol Düzlemi Bütünlüğü:** *Scaling Up / EOS* gibi yalnızca koçluk veren modeller ile *Paperclip / Activepieces* gibi yalnızca yazılım veren araçları **8 haftalık dönüşüm müfredatı + çalışan yönetim paneli** olarak tek repoda birleştirir.
3. **Lisans Hijyeni ve Sıfır Satıcı Kilidi:** Çekirdek tamamen **MIT** lisanslıdır; Elastic/AGPL lisanslı projelerle yalnızca gevşek bağlı (MCP/API) veya mimari referans düzeyinde etkileşir.
4. **FinOps + Risk Bazlı HITL Varsayılan Olarak Açık:** Dış iletişim, finansal tutar ve belirsizlik skoruna göre otomatik yönlendirme ve günlük LLM bütçe tavanı çekirdek mimaride yerleşiktir.
