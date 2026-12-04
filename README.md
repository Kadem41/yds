# YDS 75+ Çalışma Merkezi (`C:\yds`)

Bu çalışma alanı (`C:\yds`), **YDS 75+ sınav hazırlığına** yönelik tüm modüler kelime çalışmalarını, okuma parçalarını, gramer taramalarını, çalışma planlarını ve hem bilgisayarda hem Android telefonda (PWA) çalışan interaktif web uygulamasını tek merkezde toplar. *(Genel İngilizce çalışmaları daha sonraki döneme bırakılmıştır; mevcut aktif odak tamamen YDS'dir.)*

Proje kuralları ve içerik standartları için [AGENTS.md](./AGENTS.md), prompt ve değişiklik geçmişi için [proje-gunlugu.md](./proje-gunlugu.md) dosyasına bakın.

## Hızlı Başlangıç

- **İnteraktif Çalışma Uygulaması:** [uygulama/index.html](./uygulama/index.html) (bilgisayarda doğrudan açılabilir; GitHub Pages üzerinden hem **iOS** hem **Android** cihazlara PWA olarak kurulabilir).
- **70 Modüllük Tam Müfredat:** [calisma-plani/70-modul-mufredat.md](./calisma-plani/70-modul-mufredat.md) (**Faz 1 · 23 Modül Hazır**)
- **iOS, Android & GitHub Pages Kurulumu:** [kaynaklar/telefon-ve-github-pages-kurulumu.md](./kaynaklar/telefon-ve-github-pages-kurulumu.md)
- **Kelime Yol Haritası:** [yds/kelime/cekirdek-seri/00-yol-haritasi.md](./yds/kelime/cekirdek-seri/00-yol-haritasi.md) (**Modül 01–10 Hazır · 200 Kelime**)
- **Gramer Modülleri:** [yds/gramer/00-temel-gramer-tarama-testi.md](./yds/gramer/00-temel-gramer-tarama-testi.md) (Tarama + 01–05 Konu Modülleri)
- **Okuma Parçaları:** [yds/okuma-parcalari/01-uyku-ve-hafiza.md](./yds/okuma-parcalari/01-uyku-ve-hafiza.md) (**01–04 Hazır**)
- **Karma Soru Tipleri & Deneme:** [yds/soru-tipleri/01-karma-soru-tipleri-01.md](./yds/soru-tipleri/01-karma-soru-tipleri-01.md) · [yds/denemeler/01-mini-deneme-01.md](./yds/denemeler/01-mini-deneme-01.md)
- **Haftalık YDS Çalışma Planı:** [calisma-plani/haftalik-yds-plani.md](./calisma-plani/haftalik-yds-plani.md)

## Dizin Yapısı

```text
C:\yds
├── .nojekyll                       # GitHub Pages ham dosya sunumu
├── index.html                      # GitHub Pages kök yönlendiricisi -> uygulama/
├── AGENTS.md
├── README.md
├── proje-gunlugu.md                # Prompt ve değişiklik günlüğü (ajan hafızası)
├── uygulama/                       # Bilgisayar + Android PWA interaktif çalışma uygulaması
│   ├── index.html
│   ├── styles.css
│   ├── manifest.webmanifest
│   ├── sw.js
│   ├── icon.svg
│   ├── data/                       # Modüler kelime, okuma, gramer ve varsayılan plan verileri
│   └── js/                         # Uygulama bileşenleri ve durum yönetimi
├── calisma-plani/                  # Haftalık/aylık çalışma programları ve ilerleme takibi
├── kaynaklar/                      # Kurulum rehberleri, başvuru listeleri ve bağlantılar
├── yds/
│   ├── kelime/cekirdek-seri/       # 20 kelimelik anlam modülleri + anki/*.csv
│   ├── gramer/                     # Tarama testi ve YDS gramer konu özetleri
│   ├── okuma-parcalari/            # Akademik okuma metinleri ve uzun cümle analizleri
│   ├── soru-tipleri/               # Soru tipine özel strateji ve alıştırmalar
│   └── denemeler/                  # Deneme analizleri ve hata değerlendirmeleri
└── genel-ingilizce/                # (Sonraki dönem için ayrılmış genel İngilizce klasörleri)
```
