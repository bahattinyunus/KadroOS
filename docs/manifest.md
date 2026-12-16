# KadroOS Manifestosu: AI Sonrası Dönemde 10–15 Kişilik Takımlarla Ölçeklenmek

## 1. Paradigma Kırılması: Emeğin Kıtlığından Bağlamın ve Kararın Kıymetine

Geleneksel yönetim bilimi (Taylorizm'den modern Agile ve *Scaling Up* pratiklerine kadar) tek bir temel varsayım üzerine kuruluydu: **Bilişsel iş üretimi pahalıdır, yavaştır ve yalnızca insanlar tarafından yapılabilir.** Bu nedenle şirketler büyüdükçe işleri küçük parçalara böldü, departman siloları oluşturdu ve koordinasyon için orta kademe yöneticiler istihdam etti.

Otonom yapay zeka ajanlarının araştırma, içerik üretimi, müşteri iletişimi, veri analizi, yazılım geliştirme ve finansal mutabakat gibi işlerin yaklaşık %70–90'ını üstlenebildiği dönemde bu varsayım geçerliliğini yitirmiştir:

- **Üretim Maliyeti Düşerken Koordinasyon ve Doğrulama Maliyeti Arttı:** Bir teklif taslağı hazırlamak veya yazılım modülü çıkarmak dakikalar sürerken, üretilen çıktının şirket stratejisine, marka diline ve hukuki sınırlara uygunluğunu denetlemek yeni darboğaz haline geldi.
- **Şişme (Bloat) Yerine Kaldıraç (Leverage):** 10–15 kişilik bir şirket, büyüme sancılarını yeni işe alımlarla çözmeye çalıştığında iletişim maliyeti katlanarak artar ve **Kurucu Tuzağı (Founder's Dilemma)** derinleşir. Doğru ajan mimarisiyle 10–15 kişilik çekirdek bir ekip, geleneksel 80–120 kişilik bir organizasyonun operasyonel kapasitesine ulaşabilir.

## 2. Hibrit Organizasyonun 5 Temel İlkesi

### I. İnsanlar İcracı Değil, Birim Orkestratörüdür
10–15 kişilik bir ekipte her insan üye, kendi iş fonksiyonunda (Satış, Pazarlama, Ürün, Operasyon, Finans) 3 ila 8 özelleşmiş yapay zeka ajanını yöneten bir **Birim Lideri**dir. İnsanın görevi klavye başında tekrarlayan dijital işleri yapmak değil; hedef tanımlamak, ajanlara doğru bağlamı sağlamak, istisnaları çözmek ve kritik kararları onaylamaktır.

### II. Kişilere Değil, Makine Okunabilir Sistemlere Dayalı Ritim (`SOP-as-Code`)
Klasik büyüme metodolojilerinin savunduğu *"Sistem + Ritim"* disiplini, yalnızca haftalık insan toplantılarıyla sürdürülemez. Şirketin iş yapış biçimleri çalışanların zihnindeki örtük bilgi (*tacit knowledge*) olmaktan çıkarılıp versiyonlanabilir `SOP.yaml` şartnamelerine dönüştürülür.

### III. Risk Bazlı Otonomi ve İnsan Onay Kapıları (Human-in-the-Loop)
Güncel saha verileri, ajanları hiçbir insan onay kapısı olmadan doğrudan müşteriye veya üretim ortamına bağlayan ekiplerin yaklaşık %80'inin beklenmedik çıktı hatalarıyla karşılaştığını göstermektedir (onay kapısı kullananlarda bu oran ~%36'dır). KadroOS her görevi **Finansal Etki**, **Dış İletişim Hassasiyeti** ve **Belirsizlik Skoru** üzerinden puanlar:

- Düşük riskli rutin işler otonom olarak tamamlanır.
- Yüksek etkili kararlar (fiyat teklifleri, sözleşmeler, bütçe çıkışları, mimari değişiklikler) otomatik kalite denetiminden geçtikten sonra insan birim liderinin onay kuyruğuna düşer.

### IV. Tek Doğru Kurumsal Hafıza (Unified Company Brain)
Departmanlar arası silolaşma yalnızca insanlarda değil, birbirinden habersiz çalışan yapay zeka araçlarında da ortaya çıkar. Satış ajanının sunduğu vaadi operasyon ajanı bilmelidir. Tüm ajanlar aynı merkezi şirket hafızasından (`COMPANY_CONTEXT.md` ve vektör bilgi tabanı) beslenir.

### V. Bütçe Sınırları ve Veri Egemenliği (AI FinOps)
Otonom ajan döngülerinin kontrolsüz maliyet üretmesini önlemek için her departman ve ajan rolü için sert günlük bütçe tavanları (*hard budget caps*) tanımlanır. Şirketin ticari sırları tek bir kapalı kaynak SaaS sağlayıcısına kilitlenmez; açık standartlar (MCP) ve yerel/hibrit model yönlendirmesiyle kurumun kontrolünde kalır.
