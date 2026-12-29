> *“İnsan bu dünyaya ilim ve dua vasıtasıyla tekemmül etmek için gelmiştir.”*  
> — **Bediüzzaman Said Nursî**

﻿# KadroOS — AI Sonrası Hibrit Takım Yönetimi Metodolojisi ve Kontrol Düzlemi

[![Lisans: MIT](https://img.shields.io/badge/Lisans-MIT-blue.svg)](LICENSE)
[![Aktif Odak: 10-15 Kişilik Takımlar](https://img.shields.io/badge/Aktif_%C3%96l%C3%A7ek-10--15_Ki%C5%9Filik_Tak%C4%B1mlar-emerald.svg)](#2-şirket-büyüklüğüne-göre-ölçekleme-stratejisi)
[![Kapsam: Tüm İş Fonksiyonları](https://img.shields.io/badge/Kapsam-T%C3%BCm_%C4%B0%C5%9F_Fonksiyonlar%C4%B1-purple.svg)](#3-1015-kişilik-takımlar-için-departman-ve-rol-topolojisi)
[![Durum: v1.0 Çekirdek Geliştirme](https://img.shields.io/badge/Durum-v1.0_%C3%87ekirdek_Geli%C5%9Ftirme-orange.svg)](#10-yol-haritası-ve-katkıda-bulunma)

> **Yapay zeka yalnızca yazılım geliştirmeyi değil; satış, pazarlama, operasyon, müşteri ilişkileri, finans ve hukuk dahil tüm iş fonksiyonlarını kökten dönüştürdü. Artık şirketlerin rekabet gücü çalışan sayısıyla şişmekle değil; 10–15 kişilik çekirdek bir insan ekibinin, otonom yapay zeka ajanlarıyla birlikte 80–120 kişilik bir organizasyon hacmini nasıl yönettiğiyle ölçülüyor.**

**KadroOS**, yapay zeka sonrası iş dünyasında organizasyonların nasıl yönetilmesi gerektiğini araştıran açık kaynaklı bir **yönetim metodolojisi** ile bu yönetimi sahada çalıştıran **hibrit ekip kontrol düzlemi yazılımını** tek bir depoda birleştirir:

1. **Araştırma, Metodoloji ve Eğitim Müfredatı (`/docs`):** Geleneksel hiyerarşi, Scrum/Agile ve klasik *Scaling Up / EOS* modellerinin yapay zeka çağında neden tıkandığını analiz eder; şirket büyüklüğüne göre kademelendirilmiş dönüşüm çerçevesini, **10–15 kişilik takımlar** için departman bazlı görev dağılımını, 5 modüllü ekip dönüşüm müfredatını ve detaylı rakip/açık kaynak ekosistem analizini sunar.
2. **Hibrit Takım Kontrol Düzlemi Yazılımı (`/apps`, `/services`, `/packages`):** İnsan ekip üyeleri ile otonom yapay zeka ajanlarını tek bir operasyon merkezinden yöneten; görevleri finansal etki, risk ve belirsizlik skoruna göre insanlara veya ajanlara yönlendiren, ortak kurumsal hafızayı besleyen ve çıktı kalitesini denetleyen açık kaynaklı yönetim platformudur.

---

## İçindekiler

- [1. Temel Tez: Kurucu Tuzağı, Büyüme Kaosu ve AI Kaldıracı](#1-temel-tez-kurucu-tuzağı-büyüme-kaosu-ve-ai-kaldıracı)
- [2. Şirket Büyüklüğüne Göre Ölçekleme Stratejisi](#2-şirket-büyüklüğüne-göre-ölçekleme-stratejisi)
- [3. 10–15 Kişilik Takımlar İçin Departman ve Rol Topolojisi](#3-1015-kişilik-takımlar-için-departman-ve-rol-topolojisi)
- [4. 5 Modüllü Takım Dönüşüm Müfredatı (8 Haftalık Program)](#4-5-modüllü-takım-dönüşüm-müfredatı-8-haftalık-program)
- [5. Detaylı Rakip Analizi (Ticari Platformlar ve Geleneksel Metodolojiler)](#5-detaylı-rakip-analizi-ticari-platformlar-ve-geleneksel-metodolojiler)
- [6. Açık Kaynak Ekosistem Analizi ve Altyapı Yığını (Kullanacağımız Repolar)](#6-açık-kaynak-ekosistem-analizi-ve-altyapı-yığını-kullanacağımız-repolar)
- [7. KadroOS Kontrol Düzlemi Mimarisi](#7-kadroos-kontrol-düzlemi-mimarisi)
- [8. Yapılandırma ve Süreç Şartnamesi Standartları](#8-yapılandırma-ve-süreç-şartnamesi-standartları)
- [9. Depo Yapısı (Monorepo) ve Hızlı Kurulum](#9-depo-yapısı-monorepo-ve-hızlı-kurulum)
- [10. Yol Haritası ve Katkıda Bulunma](#10-yol-haritası-ve-katkıda-bulunma)

---

## 1. Temel Tez: Kurucu Tuzağı, Büyüme Kaosu ve AI Kaldıracı

Hızla büyüyen her şirket 10–15 çalışan bandına ulaştığında kritik bir kırılma yaşar: İlk günlerin her işe yetişen kurucu ve çekirdek ekip refleksi artık şirketin önündeki en büyük darboğaza (**Kurucu Tuzağı / Founder's Dilemma**) dönüşür. Geleneksel iş dünyasında bu kaos, her departmana yeni insanlar işe alarak (**Büyüme yerine Şişme / Bloat**) ve araya orta kademe yöneticiler koyarak çözülmeye çalışılırdı.

Yapay zeka ajanlarının araştırma, içerik üretimi, müşteri iletişimi, yazılım geliştirme, veri analizi ve finansal mutabakat gibi işlerin %70–90'ını otonom olarak üstlenebildiği yeni dönemde denklem kökten değişmiştir:

- **Yeni Darboğaz Üretim Değil, Karar ve Doğrulamadır:** Teklif hazırlamak, kampanya kurgulamak, müşteri talebini yanıtlamak veya yazılım modülü geliştirmek artık günler sürmüyor. Asıl darboğaz; ajanlara doğru kurumsal bağlamı vermek, hangi kararın otonom alınacağını belirlemek ve üretilen çıktının marka, hukuk ve ticari hedeflere uygunluğunu denetlemektir.
- **Çalışanlar "Uygulayıcı" Değil "Birim Orkestratörü"dür:** 10–15 kişilik bir takımdaki her insan üye, kendi uzmanlık alanında (Satış, Pazarlama, Ürün, Operasyon, Finans) 3 ila 8 arasında özelleşmiş yapay zeka ajanını yöneten birer **Orkestra Şefi** konumuna geçer.
- **Danışmanlık Tavsiyesi Yerine Çalışan Sistem ve Ritim:** Büyüme koçluğu metodolojilerinin vurguladığı *"Kişilere değil sistemlere dayalı organizasyon"* ve *"Sistem + Ritim"* ilkesi, KadroOS ile insan toplantılarına bağımlı bir temenni olmaktan çıkar; doğrudan yazılım tarafından icra edilen **makine okunabilir iş akışlarına (SOP-as-Code)** dönüşür.

---

## 2. Şirket Büyüklüğüne Göre Ölçekleme Stratejisi

Farklı ölçeklerdeki organizasyonların koordinasyon maliyeti, risk toleransı ve otonom ajan mimarisi birbirinden farklıdır. **KadroOS**, KOBİ ve kurumsal ölçeklendirme sınıflandırmasına paralel olarak 5 kademeli bir ürün ve metodoloji yol haritası sunar; **v1.0 sürümü doğrudan en yüksek çeviklik ve kaldıraç etkisine sahip 10–15 kişilik takımlara odaklanır.**

| Ölçek Kademesi | Çalışan Sayısı | Organizasyon Profili | Yönetim Modeli ve Odak | KadroOS Sürüm Planı |
| :--- | :--- | :--- | :--- | :--- |
| **Kademe 1: Mikro Ölçek** | 1 – 9 Kişi | Solo Kurucular, Erken Aşama Girişimler (*Pioneer* Evresi) | Kurucuların tüm şirket departmanlarını tek kontrol panelinden ajanlarla ikame etmesi | **Planlanan (v2.0)** |
| **Kademe 2: Çekirdek Takım (Aktif Odak)** | **10 – 15 Kişi** | **Büyüyen Scale-up'lar, Çevik KOBİ'ler, Otonom Ürün/İş Pod'ları** | **Her iş fonksiyonunda 1–2 insan lider + çoklu ajan filosu ile 80–120 kişilik çıktı üretimi** | **Aktif Odak (v1.0)** |
| **Kademe 3: Küçük İşletme** | 16 – 49 Kişi | Çok Ekipli KOBİ'ler ve Ölçeklenen Şirketler | 10–15 kişilik birden fazla otonom pod arasında ortak şirket hafızası ve görev devri | **Planlanan (v2.5)** |
| **Kademe 4: Orta Ölçekli İşletme** | 50 – 249 Kişi | Kurumsallaşan Orta Ölçekli Şirketler | Departmanlar arası bütçe yönetişimi, rol bazlı erişim kontrolü (RBAC) ve uyumluluk | **Planlanan (v3.0)** |
| **Kademe 5: Büyük İşletme** | 250+ Kişi | Holdingler ve Kurumsal Şirketler (*Enterprise*) | Çok birimli federatif ajan ağları, özel bulut/yerel model izolasyonu ve tam denetim izi | **Planlanan (v4.0)** |

### Neden 10–15 Kişilik Takımlarla Başlıyoruz?

1. **İletişim Sürtünmesi En Düşük Eşiktedir:** 10–15 kişi (klasik *Two-Pizza Team* sınırının hemen üzeri), herkesin birbirini tanıdığı, bürokrasinin henüz oluşmadığı ancak tüm temel şirket departmanlarının (Ürün, Teknoloji, Büyüme/Satış, Operasyon, Finans) ayrı uzmanlıklara kavuştuğu kritik büyüklüktedir.
2. **Maksimum Kaldıraç Etkisi:** 10–15 kişilik bir ekip, süreçlerini AI-native hale getirdiğinde yeni işe alımlarla şişmeden geleneksel 100 kişilik bir şirketin operasyonel hacmine ulaşabilir.
3. **Geleceğin Yapı Taşı (Otonom Pod Mimarisi):** 50 veya 250 kişilik organizasyonlar da AI sonrası dönemde tek bir hantal piramit yerine, birbirine API ve ortak hafıza ile bağlı **10–15 kişilik otonom hücrelerin (pod)** birleşimi olarak yönetilecektir.

---

## 3. 10–15 Kişilik Takımlar İçin Departman ve Rol Topolojisi

10–15 kişilik modern bir şirkette görev dağılımı artık *"kim hangi operasyonel angaryayı yapacak"* sorusuna göre değil; **insanların vizyon, strateji, müşteri ilişkisi ve kritik onayları; ajanların ise araştırma, üretim, takip ve otomasyonu üstlendiği** hibrit bir matrise göre yapılandırılır:

| İş Birimi | İnsan Kadrosu (10–15 Kişi) | İnsanın Temel Sorumluluğu (Karar & İlişki) | Otonom Ajan Filosu ve Görevleri (İcra & Üretim) |
| :--- | :--- | :--- | :--- |
| **Liderlik ve Strateji** | 1 – 2 Kişi *(Kurucu / Genel Müdür / COO)* | Vizyon belirleme, sermaye tahsisi, stratejik ortaklıklar ve yüksek riskli karar onayı | **Strateji ve İstihbarat Ajanları:** Pazar ve rakip takibi, günlük KPI özetleri, senaryo simülasyonu |
| **Ürün ve Teknoloji** | 3 – 4 Kişi *(Ürün Mimarı, Sistem & AI Liderleri)* | Müşteri problemini tanımlama, sistem mimarisi, veri güvenliği ve mimari onay | **Ürün & Mühendislik Ajanları:** Şartname hazırlama, kod üretimi, otomatik test, dokümantasyon |
| **Büyüme, Pazarlama ve Satış** | 3 – 4 Kişi *(Büyüme Lideri, Kurumsal Satış / Marka)* | Konumlandırma, stratejik müşteri görüşmeleri, marka dili ve anlaşma kapatma | **Growth & SDR Ajanları:** Müşteri (lead) araştırması, kişiselleştirilmiş teklif taslağı, içerik ve SEO otomasyonu |
| **Operasyon ve Müşteri Deneyimi** | 2 – 3 Kişi *(Operasyon & Müşteri Başarı Lideri)* | Süreç tasarımı, karmaşık müşteri krizlerinin çözümü ve hizmet kalitesi standartları | **Ops & Destek Ajanları:** 7/24 müşteri talep çözümü, onboarding takibi, tedarik ve lojistik otomasyonu |
| **Finans, Hukuk ve İdari İşler** | 1 – 2 Kişi *(Finans & Uyum Lideri)* | Nakit akışı yönetimi, bütçe onayı, sözleşme müzakeresi ve yasal uyumluluk | **FinOps & Hukuk Ajanları:** Fatura/mutabakat otomasyonu, sözleşme ön incelemesi, AI maliyet denetimi |

### Hibrit Takımın 4 Temel Yönetim İlkesi

1. **Önce Ajan, Sonra İnsan Kuralı:** Bir departmana yeni çalışan veya dış ajans eklemeden önce, ilgili işin Standart Operasyon Prosedürü (`SOP.yaml`) çıkarılır ve otonom ajan iş akışıyla çözülüp çözülemeyeceği test edilir.
2. **Risk Tabanlı Yetkilendirme Kademeleri (Autonomy Tiers):**
   - *Kademe 1 — Tam Otonom:* İç raporlama, veri zenginleştirme, taslak oluşturma, rutin müşteri yanıtları (İnsan onayı gerekmez).
   - *Kademe 2 — Denetimli Otonom:* Dışarıya gönderilen teklifler, pazarlama yayınları, kod birleştirmeleri (Otomatik kalite kontrolü + tek tıkla insan lider onayı).
   - *Kademe 3 — İnsan Liderliğinde:* Fiyatlandırma değişiklikleri, hukuki sözleşmeler, bütçe transferleri, kritik veritabanı işlemleri (Zorunlu insan kararı).
3. **Tek Doğru Kaynak (Unified Company Brain):** Pazarlama ajanının bilmediği bir ürün özelliğini satış ajanı vaat etmemelidir. Tüm departman ajanları aynı merkezi kurumsal hafızadan beslenir.
4. **3 Tekrar Kuralı:** Bir ekip üyesi aynı dijital işlemi 3 kereden fazla manuel yapıyorsa, o işlem KadroOS üzerinde otonom bir ajan akışına dönüştürülür.

---

## 4. 5 Modüllü Takım Dönüşüm Müfredatı (8 Haftalık Program)

Depo içerisindeki [`/docs/mufredat`](docs/mufredat/00-egitim-programi.md) dizini, geleneksel çalışan 10–15 kişilik bir ekibi 8 haftada AI-native çalışma düzenine geçiren uygulamalı eğitim programını içerir:

- **Modül 1 — İş Süreçlerini Ayrıştırma ve Niyet Tanımlama (Hafta 1–2):** Departman bazlı iş akışlarını haritalama; çalışanların zihnindeki örtük bilgiyi (*tacit knowledge*) ajanların hatasız yürütebileceği net kurallara ve kabul kriterlerine (`SOP.yaml`) dönüştürme.
- **Modül 2 — Kurumsal Hafıza ve Bağlam Mimarisi (Hafta 3–4 Ortası):** Marka tonu, ürün dokümanları, ideal müşteri profili (ICP), fiyatlandırma politikaları ve finansal kuralların ajanların erişebileceği merkezi bilgi katmanında yapılandırılması.
- **Modül 3 — Departmanlar Arası Çoklu Ajan Orkestrasyonu (Hafta 4 Ortası–6):** Satıştan operasyona, üründen finansa uzanan uçtan uca otonom iş akışları kurma; bir ajanın çıktısının diğer departman ajanına güvenli devri ve durum yönetimi.
- **Modül 4 — Kalite Denetimi, Halüsinasyon Kontrolü ve Risk Yönetişimi (Hafta 7):** Ajan çıktılarının marka, hukuk ve doğruluk standartlarına göre otomatik yargıç mekanizmalarıyla (*LLM-as-a-Judge*) denetlenmesi ve insan onay eşiklerinin kalibrasyonu.
- **Modül 5 — Yeni Nesil Ekip Performansı ve AI FinOps (Hafta 8):** Kişi başı gelir (*Revenue per Employee*), departman otonomi oranı, süreç tamamlanma hızı ve token/yazılım maliyeti getirisi (ROI) ölçümleri.

---

## 5. Detaylı Rakip Analizi (Ticari Platformlar ve Geleneksel Metodolojiler)

Saha güvenilirlik verileri, insan onay kapısını tamamen devre dışı bırakan kurumların yaklaşık %80'inin müşteri tarafında hata yaşadığını (onay kapısı kullananlarda ~%36), yaklaşık %60'ının ise ajan bütçesini aştığını göstermektedir. KadroOS'un konumu ticari platformlar ve geleneksel metodolojiler incelenerek bu boşluğa göre belirlenmiştir (ayrıntılar için [`docs/rakip-ve-ekosistem-analizi.md`](docs/rakip-ve-ekosistem-analizi.md)):

| Rakip / Kategori | Örnekler | Güçlü Olduğu Alan | 10–15 Kişilik Takım Yönetimindeki Eksikliği |
| :--- | :--- | :--- | :--- |
| **Klasik Büyüme Metodolojileri ve Koçluk** | *Scaling Up* (Rockefeller Habits), *EOS (Traction)*, ScaleUp Company, Align, Ninety.io | Kurucu tuzağını teşhis etme, vizyon hizalaması, toplantı ritmi ve çeyreklik hedef disiplini | Tamamen **insan merkezli** tasarlanmıştır; işi insanların yaptığını varsayar. Tavsiye ve koçluk verir ancak işi icra edecek AI ajan altyapısını sunmaz. |
| **Ticari AI İş Gücü Platformları** | Relevance AI, Lindy.ai, Sumus AI, Sintra AI | Kod yazmadan hızlı ajan kurulumu, e-posta/CRM otomasyonu ve hazır departman personaları | Kapalı kaynaklıdır, yüksek kredi/koltuk maliyeti yaratır ve şirketin organizasyon şeması ile insan onay yönetişimini bir işletim sistemi gibi yönetmez. |
| **Kurumsal Otomasyon Devleri** | Ema, Beam AI | Arka ofis süreçlerinde regülasyon uyumu ve onay kuyrukları | 250+ kişilik büyük holdinglere göre fiyatlandırılmıştır; 10–15 kişilik çevik takımlar için aşırı hantal ve pahalıdır. |
| **Tek Dikeyli AI Çalışanlar** | 11x / Artisan (Satış), Sierra (Destek), Devin (Yazılım) | Tek bir rolde derin uzmanlık ve uçtan uca otomasyon | Şirket içinde yeni bir silolaşma yaratır; satış ajanı operasyon ajanının ne yaptığını bilmez. |
| **AI Eklenmiş Klasik Proje Yönetimi** | ClickUp Brain, Notion AI, Motion, Linear | İnsan görev takibi, dokümantasyon ve takvim planlama | Temel mimarileri hala *"işi insan yapar, yazılım takip eder"* mantığına dayanır; ajanları asli ekip üyesi olarak orkestre edemez. |

---

## 6. Açık Kaynak Ekosistem Analizi ve Altyapı Yığını (Kullanacağımız Repolar)

KadroOS tekerleği yeniden icat etmek yerine, açık kaynak ekosistemdeki en güçlü alt katman motorlarıyla uyumlu çalışacak şekilde tasarlanmıştır:

### A. Doğrudan Entegre Edilen Altyapı Repoları

| Repo | Lisans | KadroOS İçindeki Rolü |
| :--- | :--- | :--- |
| `activepieces/activepieces` | MIT | 300+ iş uygulaması entegrasyonunu MCP sunucusu olarak dışarı açan otomasyon ve bağdaştırıcı katmanı |
| `temporalio/temporal` | MIT | İnsan onayı bekleyen uzun soluklu iş akışlarının kesintisiz ve dayanıklı yürütülmesi |
| `letta-ai/letta` | Apache-2.0 | Zamanla öğrenen, kalıcı uzun süreli kurumsal hafıza (stateful memory) katmanı |
| `langchain-ai/langgraph` | MIT | Durum makinesi tabanlı çoklu ajan iş akışları ve HITL (Human-in-the-Loop) kontrol noktaları |
| `BerriAI/litellm` | MIT | Çoklu model yönlendirme (OpenAI, Anthropic, Google, yerel Ollama/vLLM) ve departman bazlı FinOps bütçe sınırları |

### B. Referans Alınıp Ayrışılan Açık Kaynak Kontrol Düzlemleri

- **`paperclipai/paperclip` (MIT):** Ajanlar için organizasyon şeması ve bütçe sınırı sunar; ancak ağırlıklı olarak yazılım geliştirme CLI'larına ve teknik kuruculara odaklanır.
- **`kortix-ai/suna` (CompanyOS):** Ajanlara izole bulut bilgisayarı ve *Company-as-Code* yaklaşımı sunar; teknik olmayan iş liderleri (satış, operasyon, finans) için fazla geliştirici odaklıdır.
- **`makeplane/plane` (AGPL-3.0):** Self-hosted proje yönetimi ve MCP altyapısı sunar; departmanlar arası otonom risk yönlendirmesi ve FinOps yönetişimi ikincil plandadır.
- **`langgenius/dify`:** RAG tabanlı bilgi tabanı ve görsel ajan inşası için güçlüdür; ancak insan + ajan hibrit ekip organizasyon şeması ve onay yönetişimi sunmaz.

> **KadroOS'un Stratejik Farkı:** KadroOS, alttaki ajan ve otomasyon motorlarından bağımsız olarak en üst katmanda duran **açık kaynaklı Şirket İşletim Sistemidir**. *Scaling Up* ve *EOS* gibi metodolojilerin "Sistem + Ritim" disiplinini yapay zeka ajanlarıyla birleştirerek 10–15 kişilik takımlara sıfır satıcı kilidiyle sunar.

---

## 7. KadroOS Kontrol Düzlemi Mimarisi

```text
+-----------------------------------------------------------------------------------+
|                     KADRO-OS CONTROL PLANE (Next.js + React Flow)                 |
|  [SOP & Intent Studio]    [Hibrit Görev & Onay Merkezi]    [Leverage & FinOps]    |
+-----------------------------------------+-----------------------------------------+
                                          | REST / WebSocket / MCP
                                          v
+-----------------------------------------------------------------------------------+
|                HYBRID WORK ORCHESTRATOR (FastAPI + Temporal.io)                   |
|                                                                                   |
|  1. Görev Ayrıştırıcı & Bağlam Enjektörü  --->  2. Risk & Finansal Etki Motoru    |
|                                                         |                         |
|                       +---------------------------------+-------------------+     |
|                       | (Düşük Risk: Skor < Eşik)       | (Yüksek Risk)     |     |
|                       v                                 v                         |
|            [Departman Ajan Filosu]           [İnsan Birim Lideri Onay Kuyruğu]   |
+-----------------------+---------------------------------+-------------------------+
                        |                                 |
                        +----------------+----------------+
                                         | MCP Araçları & Kurumsal Hafıza
                                         v
+-----------------------------------------------------------------------------------+
|              UNIFIED COMPANY BRAIN & AUDIT GATEKEEPER (pgvector)                  |
|  [Şirket Hafızası & Politikalar] ---> [LLM-as-a-Judge Kalite & Uyum Denetimi]     |
+-----------------------------------------------------------------------------------+
```

### 5 Çekirdek Yazılım Modülü

1. **SOP & Intent Studio:** Birim liderlerinin doğal dille tanımladığı iş süreçlerini, adımları ve onay kuralları belirlenmiş makine okunabilir `SOP.yaml` akışlarına dönüştürür.
2. **Hybrid Work Router (Hibrit İş Yönlendirici):** Gelen her talebi **Finansal Etki**, **Dış İletişim Hassasiyeti** ve **Belirsizlik Skoru** üzerinden puanlar; düşük riskli işleri doğrudan ilgili departmanın ajanına, kritik işleri ise insan lidere yönlendirir.
3. **Unified Company Brain (Ortak Şirket Hafızası):** Şirket dokümanlarını, ürün bilgilerini, müşteri segmentlerini ve geçmiş kararları anlamsal hafızada tutar; her ajana yalnızca yetkili olduğu bağlamı verir.
4. **Human-in-the-Loop Approval Hub:** İnsan liderlerin ajanların ürettiği kritik çıktıları (teklif, sözleşme taslağı, kampanya, kod, ödeme emri) tek ekrandan inceleyip tek tıkla onayladığı karar merkezi.
5. **Leverage & FinOps Dashboard:** 10–15 kişilik ekibin departman bazlı otonomi oranını, kazanılan insan saatini, süreç darboğazlarını ve günlük LLM maliyetlerini canlı takip eden yönetici panosu.

---

## 8. Yapılandırma ve Süreç Şartnamesi Standartları

### Organizasyon Yapılandırması (`kadro.config.yaml`)

10–15 kişilik bir şirketin departman yapısını, insan birim liderlerini, ajan yetki sınırlarını ve günlük maliyet limitlerini tanımlayan merkezi dosya ([`kadro.config.yaml`](kadro.config.yaml)):

```yaml
version: "1.0"
organization:
  name: "Ornek Teknoloji ve Ticaret A.S."
  tier: "core_team_10_15"
  headcount_human: 12

departments:
  growth_sales:
    human_leads: ["@selin_growth", "@mert_sales"]
    autonomy_threshold: 0.40
    financial_approval_limit_try: 50000.0
    agents:
      - id: "lead-researcher"
        role: "B2B Müşteri İstihbarat ve Zenginleştirme Ajanı"
        max_autonomy: "full"
      - id: "proposal-drafter"
        role: "Kişiselleştirilmiş Teklif Hazırlama Ajanı"
        max_autonomy: "approval_required"
        approval_rule: "Teklif tutarı 50.000 TRY üzerindeyse @mert_sales onayı zorunlu"
```

### Makine Okunabilir Süreç Şartnamesi (`SOP.yaml`)

Departman ajanlarının uyması gereken iş adımlarını, kalite kurallarını ve insan onay duraklarını tanımlayan örnek şartname ([`docs/sablonlar/SOP.template.yaml`](docs/sablonlar/SOP.template.yaml)):

```yaml
sop_id: "SOP-SALES-004"
title: "Kurumsal Müşteri Talebi Değerlendirme ve Teklif Oluşturma"
department: "growth_sales"
owner: "@mert_sales"

trigger:
  source: "crm_inbound_lead"
  condition: "company_size >= 10"

steps:
  - step: 1
    agent: "lead-researcher"
    action: "Şirket web sitesini, sektörünü ve son haberlerini araştır; CRM kaydını zenginleştir."
    autonomy: "full"
  - step: 2
    type: "audit_gate"
    checks:
      - "Teklifte onaylanmamış indirim oranı bulunmamalı"
      - "Şirket marka dili ve yasal feragatname eksiksiz olmalı"
  - step: 3
    type: "human_approval"
    approver: "@mert_sales"
    condition: "estimated_deal_value_try >= 50000"
```

---

## 9. Depo Yapısı (Monorepo) ve Hızlı Kurulum

```text
KadroOS/
├── docs/                                # ARAŞTIRMA, METODOLOJİ VE MÜFREDAT
│   ├── manifest.md                      # AI Sonrası Takım ve Organizasyon Manifestosu
│   ├── olcek-matrisi.md                 # 1-9, 10-15, 16-49, 50-249, 250+ ölçek modelleri
│   ├── departman-topolojisi.md          # Satış, Pazarlama, Ops, Finans ve Tech rol dağılımı
│   ├── rakip-ve-ekosistem-analizi.md    # Ticari rakipler, Scaling Up ve açık kaynak analizi
│   ├── mufredat/                        # 10-15 kişilik takımlar için 5 modüllü dönüşüm programı
│   │   ├── 00-egitim-programi.md
│   │   ├── 01-surec-ve-niyet-tanimi.md
│   │   ├── 02-kurumsal-hafiza-mimarisi.md
│   │   ├── 03-departmanlar-arasi-orkestrasyon.md
│   │   ├── 04-kalite-denetimi-ve-risk.md
│   │   └── 05-performans-ve-finops.md
│   └── sablonlar/                       # Takımların hemen kullanabileceği hazır şablonlar
│       ├── kadro.config.template.yaml
│       ├── SOP.template.yaml
│       └── COMPANY_CONTEXT.template.md
│
├── apps/
│   └── control-plane/                   # Next.js Hibrit Takım Yönetim Paneli ve Onay Merkezi
│
├── services/
│   ├── orchestrator/                    # FastAPI hibrit görev yönlendirici, onay kuyruğu ve FinOps API
│   ├── company-brain/                   # Kurumsal hafıza, bağlam indeksleyici ve erişim servisi
│   └── audit-gatekeeper/                # Çıktı kalite denetimi (LLM-as-a-Judge / kural motoru)
│
├── packages/
│   ├── connectors/                      # Slack, E-posta, CRM, GitHub, n8n/Activepieces MCP bağdaştırıcıları
│   └── shared-schemas/                  # Ortak Pydantic ve TypeScript organizasyon, SOP ve görev şemaları
│
├── upstream/                            # EN YAKIN 5 AÇIK KAYNAK REPO (Git Submodules)
│   ├── paperclip/                       # paperclipai/paperclip (MIT — AI Company Control Plane)
│   ├── agentcontrolplane/               # humanlayer/agentcontrolplane (Apache-2.0 — HITL Control Plane)
│   ├── suna/                            # kortix-ai/suna (Elastic-2.0 — CompanyOS Referans)
│   ├── open-multi-agent/                # open-multi-agent/open-multi-agent (MIT — Self-Hosted Team Runtime)
│   ├── takt/                            # nrslib/takt (MIT — YAML Ajan Koordinasyon Topolojisi)
│   └── README.md
│
├── scripts/
│   ├── sync_upstream.sh                 # Tüm upstream repolarını --depth 1 ile çekme (Linux/macOS)
│   └── sync_upstream.ps1                # Tüm upstream repolarını --depth 1 ile çekme (Windows)
│
├── kadro.config.yaml                    # Örnek 10-15 kişilik şirket yapılandırması
├── docker-compose.yml                   # Tek komutla yerel kurulum altyapısı
├── .env.example
├── LICENSE
└── README.md
```

### Hızlı Kurulum (Quickstart)

#### Docker Compose ile Tek Komutta Kurulum

```bash
# 1. Depoyu klonlayın
git clone https://github.com/bahattinyunus/KadroOS.git
cd KadroOS

# 2. Ortam değişkenlerini hazırlayın
cp .env.example .env

# 3. Kontrol düzlemi, kurumsal hafıza, denetim ve orkestrasyon servislerini ayağa kaldırın
docker compose up -d --build
```

Servisler başlatıldıktan sonra:
- **Hibrit Takım Yönetim Paneli:** `http://localhost:3000`
- **Orkestrasyon API & Swagger:** `http://localhost:8000/docs`
- **Company Brain API:** `http://localhost:8001/docs`
- **Audit Gatekeeper API:** `http://localhost:8002/docs`

#### Yerel Geliştirme (Docker olmadan)

```bash
# 1. Python servislerini çalıştırın
pip install -r services/orchestrator/requirements.txt
uvicorn app.main:app --app-dir services/orchestrator --reload --port 8000

# 2. Kontrol Düzlemi arayüzünü başlatın
cd apps/control-plane
npm install
npm run dev
```

---

## 10. Yol Haritası ve Katkıda Bulunma

### Yol Haritası

- [x] **Faz 1 — Araştırma ve 10–15 Kişilik Takım Metodolojisi:** Tüm iş fonksiyonları için rol topolojisi, şirket büyüklüğü ölçek matrisi, 5 modüllü dönüşüm müfredatı ve pazar/açık kaynak ekosistem analizinin tamamlanması.
- [x] **Faz 2 — KadroOS v1.0 Çekirdek Kontrol Düzlemi (10–15 Kişilik Takımlar):** `kadro.config.yaml` ve `SOP.yaml` ayrıştırıcı, Hibrit İş Yönlendirici, İnsan Onay Merkezi (*Approval Hub*), Company Brain, Audit Gatekeeper ve Departman Kaldıraç Panosu.
- [ ] **Faz 3 — Canlı MCP Ekosistem ve Temporal İş Akışı Entegrasyonu:** Slack, E-posta, CRM, Google Workspace ve açık kaynak otomasyon motorlarıyla (Activepieces, n8n, OpenHands) canlı çift yönlü MCP yürütmesi.
- [ ] **Faz 4 — Çoklu Ölçek Genişlemesi (v2.0+):** Mikro ekipler (1–9 kişi) için tek kişilik orkestrasyon şablonları ve 50–250+ kişilik KOBİ/Kurumsal şirketler için çoklu pod federasyon mimarisi.

### Katkıda Bulunma ve Lisans

Farklı sektörlerdeki (yazılım, e-ticaret, ajans, üretim, danışmanlık) 10–15 kişilik hibrit takım vaka analizleri, departman bazlı yeni `SOP.yaml` şablonları ve MCP bağdaştırıcıları için Pull Request açabilirsiniz:

1. Depoyu forklayın ve çalışma dalınızı oluşturun (`git checkout -b feat/yeni-departman-sop`).
2. Değişikliklerinizi test edin (`pytest` ve `npm run build`) ve ilgili dokümantasyonu güncelleyin.
3. Açıklayıcı bir özetle Pull Request gönderin.

Bu proje **MIT Lisansı** altında lisanslanmıştır. Ayrıntılar için [LICENSE](LICENSE) dosyasına bakabilirsiniz.

---

<p align="center">
  <em>“İnsan bu dünyaya ilim ve dua vasıtasıyla tekemmül etmek için gelmiştir.”</em><br>
  <sub>— Bediüzzaman Said Nursî</sub>
</p>
