# Modül 1: İş Süreçlerini Ayrıştırma ve Niyet Tanımlama (Hafta 1–2)

## Amaç
Ekibin haftalık zamanının en az %50'sini alan tekrarlayan işleri tespit etmek ve çalışanların zihnindeki örtük bilgiyi (*tacit knowledge*) ajanların hatasız yürütebileceği deterministik şartnamelere (`SOP.yaml`) dönüştürmek.

## Temel Kavramlar
1. **3 Tekrar Kuralı (Rule of Three):** Bir ekip üyesi aynı dijital işlemi haftada 3 kereden fazla manuel yapıyorsa, bu işlem derhal SOP adayı olarak işaretlenir.
2. **Belirsizlikten Arındırılmış Niyet:** "Müşteriye güzel bir teklif hazırla" bir SOP değildir. Tetikleyici (*trigger*), veri kaynağı, yasaklı ifadeler (*guardrails*) ve insan onay eşiği açıkça tanımlanmalıdır.
3. **Ön Sorgulama (Pre-flight Interrogation):** SOP yazıldıktan sonra bir ajandan bu SOP'taki eksik uç durumları (edge-case) tespit etmesi istenir.

## Uygulama Atölyesi
- Her departman lideri (Satış, Operasyon, Ürün/Teknoloji, Finans) haftalık takvimini çıkarır ve en çok zaman alan 3 tekrarlayan süreci seçer.
- [`docs/sablonlar/SOP.template.yaml`](../sablonlar/SOP.template.yaml) şablonunu kullanarak her süreç için bir `SOP.yaml` dosyası oluşturur.
- Oluşturulan şartnameler KadroOS **SOP & Intent Studio** üzerinden doğrulanır.
