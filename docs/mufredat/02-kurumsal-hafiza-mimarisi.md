# Modül 2: Kurumsal Hafıza ve Bağlam Mimarisi (Hafta 3–4 Ortası)

## Amaç
Ajanların halüsinasyon görmesini, eski fiyat listelerini kullanmasını veya marka diline aykırı yanıt üretmesini önleyecek tek doğru kaynak (**Unified Company Brain**) katmanını kurmak.

## Temel Kavramlar
1. **Ajan Anayasası (`COMPANY_CONTEXT.md`):** Şirketin değer önerisi, İdeal Müşteri Profili (ICP), fiyatlandırma kırmızı çizgileri, yasaklı ifadeler ve KVKK/GDPR sınırları tek bir versiyonlu dokümanda toplanır.
2. **Departman Bazlı Bağlam İzolasyonu:** Destek ajanı ürün dokümanlarını ve SLA kurallarını görür; ancak şirket bordro veya yatırımcı finansallarına erişemez.
3. **MCP (Model Context Protocol) ile Canlı Bağlam:** Statik PDF'ler yerine CRM, e-posta, GitHub ve muhasebe sistemleri MCP bağdaştırıcıları aracılığıyla salt-okunur veya kontrollü yazma yetkisiyle bağlanır.

## Uygulama Atölyesi
- [`docs/sablonlar/COMPANY_CONTEXT.template.md`](../sablonlar/COMPANY_CONTEXT.template.md) dosyası şirket gerçeklerine göre doldurulur.
- `services/company-brain` servisine şirket dokümanları yüklenir ve departman bazlı arama testleri çalıştırılır.
