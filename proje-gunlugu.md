# Proje Günlüğü (`C:\yds`)

Bu dosya, projede verilen kullanıcı istemlerini (prompt) ve bu istemler doğrultusunda yapılan değişiklikleri kronolojik olarak (en yeni kayıt en üstte olacak şekilde) kayıt altına alır.

**Amaç:** Proje üzerinde çalışan tüm ajanların her yeni oturumda proje geçmişini, alınan kararları ve güncel durumu hızla hatırlayarak verimli çalışmasını sağlamak.

---

## Güncel Proje Durumu (Hızlı Özet)

- **Hedef:** YDS 75+ (mevcut seviye A2–B1, B2–C1 akademik köprü yaklaşımı). Genel İngilizce çalışmaları sonraki döneme bırakıldı.
- **Müfredat İlerlemesi:** 70 modüllük planın **Faz 1 (23 Modül)** bölümü tamamlandı; Faz 2–4 (47 modül) planlandı.
  - **Kelime:** 10/30 modül hazır (`yds/kelime/cekirdek-seri/01..10`, 200 kelime + 10 Anki `.csv`)
  - **Gramer:** 6/12 modül hazır (`yds/gramer/00..05`, Tarama Testi + 5 konu)
  - **Okuma:** 4/15 parça hazır (`yds/okuma-parcalari/01..04`)
  - **Soru Tipleri:** 2/8 modül hazır (`yds/soru-tipleri/01..02`)
  - **Deneme:** 1/5 deneme hazır (`yds/denemeler/01-mini-deneme-01.md`, 25 soru)
- **Uygulama (`uygulama/`):** Bilgisayar, Android ve iOS (GitHub Pages) uyumlu PWA v5 aktif. Modüler JS veri dosyaları (`uygulama/data/`), görünüm bileşenleri (`uygulama/js/`), çevrimdışı destek (`sw.js`) ve PWA kurulum yardımcısı (`pwa-install.js`) mevcut. Veriler cihaz bazlı yerel (`localStorage` + JSON yedekleme) tutulur; bulut senkronizasyonu profil sistemi eklenene kadar devre dışı bırakıldı.
- **Aktif Ajan Kuralları (`AGENTS.md`):**
  - Her commit öncesi İngilizce commit mesajı önerilir.
  - Her değişiklik sonrası bu günlük güncellenir.

---

## Kayıt Şablonu (Yeni Kayıtlar İçin)

```markdown
### #NNN — YYYY-MM-DD | Kısa Başlık
- **Prompt / İstem:** Kullanıcının talebi (özet veya birebir).
- **Yapılan Değişiklikler:**
  - `dosya/yolu`: Kısa açıklama.
- **Kararlar / Notlar:** (Varsa mimari kararlar, kurallar veya sonraki adımlar.)
```

---

## Değişiklik ve Prompt Kayıtları

### #005 — 2026-12-04 | iOS Safari Seslendirme (TTS) Uyumluluk Düzeltmesi
- **Prompt / İstem:** "@[Quote] uyumlu hale getir" (`storage.js içindeki seslendirme motorunu iOS Safari uyumlu hale getirebilirim.`)
- **Yapılan Değişiklikler:**
  - `uygulama/js/storage.js`: `window.YDS_TTS` motoru iOS Safari (WebKit) uyumlu hale getirildi — boşta gereksiz `speechSynthesis.cancel()` çağrısı engellendi, yalnızca aktif konuşma varken `cancel()` + 60 ms gecikmeli başlatma eklendi, iOS’ta indirilmemiş/uyumsuz ses seçimini önleyen `pickVoice` mantığı ve `onerror` uyarı bildirimi eklendi.
  - `uygulama/sw.js`: Önbellek sürümü `yds-studio-v5` olarak güncellendi.
- **Kararlar / Notlar:** iOS Safari’de kullanıcı dokunuşu bağlamının korunması için boşta iken `synth.speak()` senkron çağrılır; `utter.voice` yalnızca doğrulanmış yerel doğal iOS seslerinde atanır, aksi halde sistem varsayılanına bırakılır.

### #004 — 2026-12-04 | Bulut Senkronizasyonunun Devre Dışı Bırakılması (Profil Sistemi Öncesi)
- **Prompt / İstem:** "aslında cihazlar arasında eşitleme işlemş yapamk istemiyorum tam olarak. yalnızca profil bilgisi varsa eşitleme yapmak isityorum. çünkü bağlaancak android teelfon bana ios ise arkadaşıma ait. senkronizasyon işini şimdilik iptal edelim. daha sonra profil sistemi getireceğiz."
- **Yapılan Değişiklikler:**
  - `uygulama/js/pwa-install.js`: `cloud-sync.js` içindeki Android/iOS PWA kurulum yardımcıları (`window.YDS_PWA`) ayrı dosyaya çıkarıldı.
  - `uygulama/js/cloud-sync.js`: Kaldırıldı (GitHub Gist tabanlı bulut senkronizasyonu devre dışı bırakıldı).
  - `uygulama/index.html`, `uygulama/js/app.js`, `uygulama/js/storage.js`: Bulut senkronizasyonu arayüzü, açılış eşitlemesi ve otomatik gönderim kancaları kaldırıldı; yerel JSON yedekleme ve PWA kurulum penceresi korundu.
  - `uygulama/sw.js`: Önbellek sürümü `yds-studio-v4` olarak güncellendi ve önbellek listesi `pwa-install.js` ile eşitlendi.
  - `kaynaklar/telefon-ve-github-pages-kurulumu.md`: Bulut senkronizasyonu bölümü kaldırılıp cihaz bazlı yerel saklama ve manuel JSON yedekleme bilgisi eklendi.
- **Kararlar / Notlar:** Farklı kullanıcıların telefonlarındaki ilerlemelerin birbirine karışmaması için her cihaz bağımsız yerel depolama kullanır; senkronizasyon özelliği ileride profil sistemi ile birlikte yeniden eklenecektir.

### #003 — 2026-12-04 | Proje Günlüğü ve Ajan Hafıza Kuralının Oluşturulması
- **Prompt / İstem:** "şu ana kadar ve bundan sonrası için projede verilen promtları ve bu promtlar doğrultuusnda yapılan değişikliklerİ tutan bir günlük tutulsun. özellikle proje üzerinde çalışan ajanların verimli çalışabilmesini ve proje içeriği hatırlayabilmesine katkı sağlansın"
- **Yapılan Değişiklikler:**
  - `proje-gunlugu.md`: Proje durum özeti, standart kayıt şablonu ve bugüne kadarki geçmişi içeren merkezi proje günlüğü oluşturuldu.
  - `AGENTS.md`: **Proje Günlüğü ve Ajan Hafızası** bölümü eklendi; ajanların göreve başlarken günlüğü okuması ve her anlamlı değişiklik sonrası yeni kayıt düşmesi zorunlu kılındı.
  - `README.md`: Proje günlüğüne hızlı erişim bağlantısı ve dizin ağacı girişi eklendi.
- **Kararlar / Notlar:** En yeni kayıt en üstte tutulur; böylece ajanlar dosyanın yalnızca üst kısmını okuyarak hem güncel özete hem de son yapılan işlemlere anında erişebilir.

### #002 — 2026-12-01 | İngilizce Commit Mesajı Kuralının Eklenmesi
- **Prompt / İstem:** "bundan sonra bu projede her ajan tarafından uyulması gereken kurallar; her commit öncesi uyugn bir commit mesajı öner (ingilizce)"
- **Yapılan Değişiklikler:**
  - `AGENTS.md`: **Git ve Commit Kuralları** bölümü eklendi (`8e931bb`).
- **Kararlar / Notlar:** Bundan sonraki tüm değişikliklerde commit öncesinde uygun bir İngilizce commit mesajı önerilecek.

### #001 — 2026-11-30 | Başlangıç Kurulumu: YDS 75+ Çalışma Alanı, Faz 1 (23 Modül) ve PWA Uygulaması (v3)
- **Prompt / İstem:** *(Günlük sistemi kurulmadan önceki ilk oluşturma oturumlarının toplu özeti — commit `833ffc2`)* YDS 75+ hazırlık çalışma alanının kurulması, 70 modüllük müfredatın tasarlanması, Faz 1 içeriklerinin üretilmesi ve bilgisayar/iOS/Android uyumlu interaktif PWA uygulamasının geliştirilmesi.
- **Yapılan Değişiklikler:**
  - **Çekirdek & Planlama:** `AGENTS.md`, `README.md`, `.gitignore`, `.nojekyll`, `calisma-plani/70-modul-mufredat.md`, `calisma-plani/haftalik-yds-plani.md`, `kaynaklar/telefon-ve-github-pages-kurulumu.md`.
  - **Kelime (10 Modül · 200 Kelime + Anki):** `yds/kelime/cekirdek-seri/00-yol-haritasi.md`, `01`–`10` arası modül dosyaları ve `yds/kelime/cekirdek-seri/anki/` altında karşılık gelen 10 `.csv` dosyası.
  - **Gramer (6 Modül):** `yds/gramer/00-temel-gramer-tarama-testi.md` ve `01`–`05` arası konu modülleri (Tenses, Passive/Causatives, Modals, Bağlaçlar-1, Relative Clauses).
  - **Okuma (4 Parça):** `yds/okuma-parcalari/01-uyku-ve-hafiza.md`, `02-kentsel-isi-adalari.md`, `03-yapay-zeka-ve-tibbi-teshis.md`, `04-antik-ipek-yolu.md`.
  - **Soru Tipleri & Deneme:** `yds/soru-tipleri/01-karma-soru-tipleri-01.md`, `02-karma-soru-tipleri-02.md`, `yds/denemeler/01-mini-deneme-01.md` (25 soru).
  - **İnteraktif PWA Uygulaması (`uygulama/`):** `index.html`, `styles.css`, `manifest.webmanifest`, `sw.js`, ikonlar (`icons/`), 14 modüler veri dosyası (`uygulama/data/`), 11 uygulama/görünüm modülü (`uygulama/js/` — dashboard, vocab, grammar, reading, qtypes, exams, planner, storage, cloud-sync, selection-tools, app) ve kök yönlendiriciler (`index.html`, `yds.html`).
- **Kararlar / Notlar:** Genel İngilizce klasörleri (`genel-ingilizce/`) oluşturuldu ancak içerik üretimi sonraki döneme ertelendi. Yeni eklenen her `yds/` içeriğinin `uygulama/data/`, `uygulama/index.html` ve `uygulama/sw.js` ile senkron tutulması kurala bağlandı.
