# Proje Kuralları (`C:\yds`)

## Proje Amacı

Bu çalışma alanı, YDS sınavına hazırlık ve genel İngilizce çalışmalarını düzenli, kalıcı ve takip edilebilir bir yapıda yürütmek için oluşturulmuştur.

- **Öğrenci Profili ve Hedef:** Hedef YDS 75+ puan; mevcut seviye A2–B1 (temel gramer destekli, B2–C1 akademik köprü yaklaşımı).
- **Aktif Odak:** YDS 75+ hazırlığı (Genel İngilizce çalışmaları yaklaşık 6–7 ay sonraya ertelendi; mevcut içerik ve uygulama geliştirmeleri öncelikle YDS odaklı yürütülür).

## Temel Dosya ve Dizin Kuralı

- Aksi kullanıcı tarafından açıkça belirtilmediği sürece oluşturulan veya düzenlenen her döküman mutlaka `C:\yds` klasörü altında, içeriğine uygun alt dizine kaydedilir.
- Geçici klasörlere, masaüstüne veya proje dışı dizinlere çalışma dökümanı kaydedilmez.

## Dizin Yapısı ve Kullanım Alanları

- `yds/kelime/`: YDS odaklı akademik kelimeler, bağlaçlar, edatlar, phrasal verb listeleri ve eş anlamlı kelime çalışmaları.
- `yds/gramer/`: YDS'de sık çıkan dil bilgisi konuları (tenses, modals, passive, conditionals, relative/noun/adverbial clauses vb.) ve konu özetleri.
- `yds/okuma-parcalari/`: Akademik okuma metinleri, paragraf analizleri, kelime çıkarımları ve çeviri alıştırmaları.
- `yds/soru-tipleri/`: Cümle tamamlama, diyalog, anlamca en yakın cümle, paragraf tamamlama ve anlam bütünlüğünü bozan cümle gibi YDS soru tiplerine özel taktik ve alıştırmalar.
- `yds/denemeler/`: Deneme sınavı çözümleri, süre ve net analizleri, yanlış yapılan soruların incelemeleri.
- `genel-ingilizce/kelime-ve-kalip/`: Günlük hayatta kullanılan kelimeler, deyimler, kalıp ifadeler (collocations, idioms) ve pratik kelime notları.
- `genel-ingilizce/gramer/`: Genel İngilizce dil bilgisi temelleri, konu anlatımları ve pekiştirme alıştırmaları.
- `genel-ingilizce/okuma-yazma/`: Genel okuma metinleri, hikâye/makale özetleri ve writing (paragraf, e-posta, essay) pratikleri.
- `genel-ingilizce/dinleme-konusma/`: Dinleme notları, podcast/video transkriptleri, telaffuz ve konuşma kalıpları.
- `calisma-plani/`: Haftalık/aylık çalışma programları, hedef takibi ve ilerleme kayıtları.
- `kaynaklar/`: Başvuru kaynakları, yararlı bağlantılar, terim sözlükleri ve genel rehber dokümanları.
- `uygulama/`: Telefon (Android PWA) ve bilgisayarda çalışan modüler interaktif YDS çalışma uygulaması (`uygulama/data/` altında modül veri dosyaları).

## Dosya Adlandırma ve Biçim Kuralları

- Varsayılan dosya formatı Markdown (`.md`) olmalıdır. Anki dışa aktarımları için hazırlanan UTF-8 `.csv` dosyaları ise ilgili klasör altındaki `anki/` dizinine kaydedilir.
- Dosya adları tamamen küçük harf, Türkçe karakter olmadan (ASCII: `c`, `g`, `i`, `o`, `s`, `u`) ve kelimeler arası tire (`-`) ile ayrılmış biçimde oluşturulur (ör. `phrasal-verbs-01.md`, `tenses-ozet.md`, `2026-hafta-01-plani.md`).
- İlgili konu büyüdüğünde veya alt başlıklar arttığında ilgili dizin içinde alt klasör açılabilir.

## İçerik ve Çalışma Standartları

- Konu açıklamaları Türkçe, örnek cümleler İngilizce (gerekirse Türkçe çevirisiyle) yazılır.
- Kelime listelerinde standart olarak şu tablo yapısı tercih edilir:
  `| Kelime | Telaffuz | Tür | Türkçe Anlam | Kalıp (Collocation) | Eş Anlamlılar / İpucu | Örnek Cümle |`
- `yds/kelime/cekirdek-seri/` altındaki 20 kelimelik modüllerde anlam grupları, IPA + pratik okunuş ipucu, collocation, kısa okuma parçası (Türkçe çevirisi ve temel gramer notlarıyla), mini test (cevap anahtarı ve açıklamalarıyla) ve Anki `.csv` çıktısı birlikte hazırlanır.
- `yds/` altında yeni bir kelime modülü, okuma parçası veya gramer testi oluşturulduğunda karşılık gelen JS veri modülü de `uygulama/data/` içine eklenir, `uygulama/index.html` dosyasına bağlanır ve `uygulama/sw.js` önbellek listesine işlenir.
- Soru çözümleri ve denemelerde doğru cevaplar, kısa çözüm açıklamaları ve yapılan hataların özeti mutlaka eklenir.

## Git ve Commit Kuralları

- Her commit öncesinde yapılan değişikliklere uygun, İngilizce bir commit mesajı önerilir.

## Proje Günlüğü ve Ajan Hafızası

- Proje geçmişi, verilen kullanıcı istemleri (prompt) ve yapılan değişiklikler kök dizindeki `proje-gunlugu.md` dosyasında (en yeni kayıt en üstte olacak şekilde) tutulur.
- Yeni bir göreve başlayan her ajan, proje bağlamını ve son durumu hatırlamak için önce `proje-gunlugu.md` dosyasının üst kısmını (**Güncel Proje Durumu** ve son kayıtları) kontrol eder.
- Projede dosya ekleyen, değiştiren veya kural/yapı güncelleyen her kullanıcı isteminin ardından `proje-gunlugu.md` dosyasına şablona uygun yeni bir kayıt eklenir (sıra no, tarih, istem özeti, etkilenen dosyalar ve varsa kritik kararlar).
- Yeni modül, faz veya uygulama özelliği eklendiğinde `proje-gunlugu.md` başındaki **Güncel Proje Durumu** özeti de güncellenir.
