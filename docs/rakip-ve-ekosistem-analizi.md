# Detaylı Rakip ve Açık Kaynak Ekosistem Analizi

AI sonrası takım yönetimi pazarı; **kodu veya işi icra eden ajanlar (execution runtime)**, **geleneksel büyüme danışmanlıkları** ve **insan merkezli görev takip yazılımları** arasında bölünmüş durumdadır. KadroOS bu üç kümenin kesişimindeki boşluğu doldurur.

## 1. Saha Gerçekliği: Neden Kontrol Düzlemi Zorunlu?

Güncel kurumsal AI ajan güvenilirlik araştırmaları iki kritik gerçeği ortaya koymaktadır:
- İnsan onay kapısını (Human-in-the-Loop) devre dışı bırakan ekiplerin **~%80'i** müşteri tarafında veya üretimde beklenmedik ajan hatası yaşamaktadır (onay kapısı kullananlarda bu oran **~%36**).
- Katı bütçe tavanı (FinOps guardrails) tanımlamayan ekiplerin **~%60'ı** otonom ajan döngüleri nedeniyle öngörülen LLM bütçesini aşmaktadır.

## 2. Ticari Rakipler ve Geleneksel Metodolojiler

### A. Klasik Büyüme Metodolojileri ve Koçluk (Scaling Up / EOS)
- **Temsilciler:** *Scaling Up* (Verne Harnish / Rockefeller Habits 2.0), *ScaleUp Company* (global & Türkiye), *EOS (Traction)*, Align, Ninety.io.
- **Güçlü Yönü:** Kurucu tuzağını (Founder's Dilemma) doğru teşhis eder; *Netlik (Clarity), Yapı (Structure), Sonuç (Results)* ve *Sistem + Ritim* disiplini kazandırır.
- **Boşluk:** Tamamen insan merkezli danışmanlık ve toplantı ritmine dayanır. "15 kişiyle dev operasyon yönetin" vizyonunu anlatır ancak o işi fiilen icra edecek AI ajan işletim sistemini sunmaz.

### B. Ticari AI İş Gücü (Digital Employee) Platformları
- **Temsilciler:** Relevance AI, Lindy.ai, Sumus AI, Sintra AI.
- **Güçlü Yönü:** Hızlı no-code kurulum, hazır departman personaları ve zengin SaaS entegrasyonları.
- **Boşluk:** Kapalı kaynaklıdır, yüksek kredi/koltuk maliyeti doğurur, şirket verisini satıcıya kilitler ve 10–15 kişilik bir şirketin departman onay matrisini/organizasyon şemasını bir işletim sistemi gibi yönetmez.

### C. Kurumsal Süreç Otomasyonu (Enterprise)
- **Temsilciler:** Ema, Beam AI.
- **Güçlü Yönü:** Büyük kurumlara yönelik arka ofis onay kuyrukları ve regülasyon uyumu.
- **Boşluk:** 250+ kişilik holdinglere göre fiyatlandırılmıştır; 10–15 kişilik çevik takımlar için aşırı pahalı ve hantaldır.

### D. Tek Dikeyli Ajanlar & AI Eklenmiş Proje Yönetimi
- **Temsilciler:** 11x / Artisan (Satış), Sierra (Destek), Devin / Claude Code (Yazılım); ClickUp Brain, Notion AI, Motion, Linear.
- **Boşluk:** Tek dikeyli ajanlar şirket içinde yeni veri siloları oluşturur. Klasik proje araçları ise AI'ı mevcut insan ticket sistemine yalnızca "asistan" olarak yamar.

## 3. Açık Kaynak Ekosistem: Entegre Edilecek ve Ayrışılacak Repolar

### Doğrudan Entegre Edilen Altyapı Repoları

| Repo | Lisans | Rolü |
| :--- | :--- | :--- |
| `activepieces/activepieces` | MIT | 300+ iş uygulaması entegrasyonunu MCP sunucusu olarak dışarı açan otomasyon motoru |
| `temporalio/temporal` | MIT | Saatler veya günler boyunca insan onayı bekleyebilen dayanıklı iş akışı motoru |
| `letta-ai/letta` | Apache-2.0 | Kalıcı, zamanla öğrenen kurumsal hafıza (stateful memory) |
| `langchain-ai/langgraph` | MIT | Deterministik çoklu ajan durum makineleri ve HITL kontrol noktaları |
| `BerriAI/litellm` | MIT | Çoklu bulut/yerel model yönlendirmesi ve departman bazlı FinOps bütçe sınırları |

### Referans Alınıp Ayrışılan Açık Kaynak Kontrol Düzlemleri

| Repo | Lisans | Güçlü Yönü | KadroOS ile Farkı |
| :--- | :--- | :--- | :--- |
| `paperclipai/paperclip` | MIT | Ajan organizasyon şeması ve bütçe tavanı | Yazılım CLI'larına ve teknik kuruculara odaklanır; tüm iş departmanları ve dönüşüm müfredatı yoktur. |
| `kortix-ai/suna` | Apache-2.0 | CompanyOS, izole bulut bilgisayarı, Company-as-Code | Geliştirici odaklıdır; satış, operasyon ve finans liderlerinin doğrudan yönetebileceği bir onay/SOP paneli sunmaz. |
| `makeplane/plane` | AGPL-3.0 | Self-hosted proje yönetimi ve MCP | Klasik ticket/issue takibi merkezlidir; risk bazlı otonom iş yönlendirme ve AI FinOps ikincildir. |
| `langgenius/dify` | Apache-2.0 | RAG bilgi tabanı ve görsel ajan inşası | Ajan inşa platformudur; hibrit insan + ajan takım işletim sistemi değildir. |

## 4. KadroOS'un 4 Stratejik Ayrışma Noktası
1. **10–15 Kişilik Net Ölçek Reçetesi** (ne solo founder oyuncağı, ne 500 kişilik holding bürokrasisi).
2. **Metodoloji + Çalışan Yazılım Bütünlüğü** (8 haftalık dönüşüm müfredatı + kontrol düzlemi tek repoda).
3. **Motor Bağımsız Üst Katman (Meta-Orchestrator)** (Activepieces, n8n, LiteLLM, MCP ile birlikte çalışır).
4. **Sıfır Satıcı Kilidi ve Veri Egemenliği** (MIT lisanslı, self-hosted, yerel/hibrit model destekli).
