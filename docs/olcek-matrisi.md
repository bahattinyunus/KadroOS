# Şirket Büyüklüğüne Göre Ölçekleme Matrisi

Farklı büyüklüklerdeki organizasyonların koordinasyon maliyeti, risk toleransı, regülasyon yükü ve otonom ajan mimarisi birbirinden farklıdır. KadroOS, 5 kademeli bir ölçekleme stratejisi izler ve **v1.0 sürümünde doğrudan 10–15 kişilik çekirdek takımlara** odaklanır.

## 5 Kademeli Organizasyon Ölçek Matrisi

| Kademe | İnsan Kadrosu | Evre / Profil | Hedeflenen AI Kaldıraç Kapasitesi | Mimari Odak | Sürüm |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Kademe 1: Mikro Ölçek** | 1 – 9 Kişi | Solo Kurucular, Erken Aşama Girişim (*Pioneer*) | 15 – 30 kişilik çıktı | Kurucu merkezli tek panel, hazır departman ajan paketleri | v2.0 |
| **Kademe 2: Çekirdek Takım (Aktif Odak)** | **10 – 15 Kişi** | **Scale-up'lar, Çevik KOBİ'ler, Otonom Pod'lar** | **80 – 120 kişilik çıktı** | **Departman bazlı insan lider + ajan filosu, SOP-as-Code, Approval Hub** | **v1.0** |
| **Kademe 3: Küçük İşletme** | 16 – 49 Kişi | Çok Ekipli KOBİ'ler (*Rollercoaster → Management*) | 200 – 400 kişilik çıktı | 2–4 adet otonom pod arasında ortak hafıza ve görev devri | v2.5 |
| **Kademe 4: Orta Ölçekli İşletme** | 50 – 249 Kişi | Kurumsallaşan Şirketler (*Scaleup*) | 800+ kişilik çıktı | Departman bazlı RBAC, bütçe yönetişimi, denetim izi (Audit Log) | v3.0 |
| **Kademe 5: Büyük İşletme** | 250+ Kişi | Holdingler ve Kurumsal Yapılar (*Flow / Enterprise*) | Sınırsız federatif kapasite | Çok birimli federatif ajan ağları, on-prem / yerel LLM izolasyonu | v4.0 |

## Neden 10–15 Kişilik Ölçekle Başlıyoruz?

1. **Kurucu Tuzağının (Founder's Dilemma) Başladığı Tam Nokta:** 10 kişiye kadar şirket kurucunun sezgisi ve doğrudan temasıyla yürür. 10–15 kişi bandında iletişim kanalları hızla artar ve kurucu her kararın darboğazı haline gelir.
2. **Tüm Temel İş Fonksiyonlarının Ayrışması:** 10–15 kişilik bir ekipte Liderlik, Ürün/Teknoloji, Büyüme/Satış, Operasyon/Destek ve Finans/Hukuk rolleri artık belirginleşmiştir; ancak henüz hantal orta kademe bürokrasi oluşmamıştır.
3. **Otonom Pod (Hücre) Yapı Taşı:** AI sonrası büyük organizasyonlar da devasa hiyerarşiler yerine, birbirine API ve ortak hafıza ile bağlı 10–15 kişilik otonom pod'lar halinde örgütlenir. Kademe 2'yi mükemmel çözen sistem, üst kademelerin temel yapı taşını oluşturur.
