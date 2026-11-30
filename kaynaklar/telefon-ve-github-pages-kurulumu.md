# iOS, Android Kurulumu, GitHub Pages ve Bulut Senkronizasyonu

Bu rehber, `C:\yds\uygulama\` içindeki **YDS 75+ Çalışma Stüdyosu**'nu tek bir URL üzerinden yayınlayıp hem **iPhone/iPad (iOS)** hem de **Android** telefonlarına gerçek bir mobil uygulama (PWA) gibi kurmanı ve ilerlemeni cihazlar arasında otomatik eşitlemeni sağlar.

> [!NOTE]
> Bilgisayarda doğrudan kullanmak istersen sunucuya gerek yoktur: `C:\yds\uygulama\index.html` dosyasını Chrome/Edge üzerinden açabilirsin.

---

## Adım 1 — GitHub Üzerinde Depo (Repository) Oluşturma ve Yayınlama

Yerel `C:\yds` klasöründe Git deposu ve ilk commit hazırlanmıştır. Sadece şu adımlarla GitHub'a göndermen yeterlidir:

1. [github.com](https://github.com) hesabına giriş yap ve sağ üstten **+ → New repository** seçeneğine tıkla.
2. **Repository name:** Örneğin `yds-calisma` yaz.
3. **Visibility:** Ücretsiz GitHub Pages için **Public** seç (*uygulama verilerin tamamen kendi cihazında veya kendi gizli Gist'inde tutulur; depoda kişisel veri bulunmaz*), ardından **Create repository**'ye bas.
4. Bilgisayarında PowerShell açıp şu komutları çalıştır (`KULLANICI_ADIN` yerine kendi GitHub kullanıcı adını yaz):

```powershell
cd C:\yds
git remote add origin https://github.com/KULLANICI_ADIN/yds-calisma.git
git push -u origin main
```

5. GitHub'da deponun **Settings → Pages** sekmesine gir:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` ve klasör **`/ (root)`** seçip **Save** de.
6. 1–2 dakika içinde uygulaman yayına açılır:
   `https://KULLANICI_ADIN.github.io/yds-calisma/`

---

## Adım 2 — Android Telefona Kurulum (Chrome)

1. Android telefonunda **Chrome** ile `https://KULLANICI_ADIN.github.io/yds-calisma/` adresini aç.
2. Sağ üst **üç nokta (⋮)** menüsünden **"Uygulamayı yükle"** (*Install app*) veya **"Ana ekrana ekle"** seçeneğine dokun *(istersen uygulamanın sağ üstündeki **💾** menüsünde beliren **"📲 Bu Cihaza Uygulama Olarak Kur"** düğmesini de kullanabilirsin)*.
3. Ana ekranda **YDS 75+** ikonu oluşur; tam ekran açılır ve ilk yüklemeden sonra **çevrimdışı** da çalışır.

---

## Adım 3 — iOS (iPhone / iPad) Kurulumu (Safari)

1. iPhone/iPad cihazında mutlaka **Safari** tarayıcısını aç ve `https://KULLANICI_ADIN.github.io/yds-calisma/` adresine git *(iOS'ta tam ekran PWA kurulumu Safari üzerinden yapılır)*.
2. Alt araç çubuğundaki **Paylaş (`⬆️`)** düğmesine dokun.
3. Aşağı kaydırıp **"Ana Ekrana Ekle"** (*Add to Home Screen*) seçeneğine dokun ve sağ üstten **Ekle**'ye bas.
4. Ana ekranda `180×180` yüksek çözünürlüklü **YDS 75+** simgesi oluşur; çentik/Dynamic Island uyumlu tam ekran modda çalışır.

---

## Adım 4 — Bilgisayar + Android + iOS Otomatik Bulut Senkronizasyonu (Gizli GitHub Gist)

İlerlemeni (bildiğin kelimeler, SRS kartları, haftalık plan düzenlemelerin, görevlerin, takvim ve deneme geçmişin) üç cihaz arasında **tek tıkla / otomatik** eşitlemek için gizli GitHub Gist senkronizasyonunu açabilirsin:

1. GitHub'da sağ üst profil simgene → **Settings** → sol en alttan **Developer settings** → **Personal access tokens → Tokens (classic)** yoluna git.
2. **Generate new token (classic)** de, yalnızca **`gist`** kutucuğunu işaretle (*başka hiçbir izin gerekmez*), **Generate token**'a bas ve token'ı kopyala.
3. Uygulamada üst bardaki **💾** (*Yedekle / Eşitle*) simgesine tıkla → **Bulut Senkronizasyonu (Gizli GitHub Gist)** bölümüne token'ı yapıştır ve **Ayarları Kaydet**'e bas.
4. İlk cihazda **🔄 Akıllı Eşitle** (veya **⬆️ Buluta Gönder**) dediğinde hesabında sana özel **gizli (secret)** bir `yds-studio-sync.json` Gist'i oluşturulur.
5. Diğer telefonlarına sadece **aynı token**'ı girip **🔄 Akıllı Eşitle** demen yeterlidir — Gist ID otomatik bulunur ve ilerlemen birebir aktarılır.
   - *(Token sadece cihazının tarayıcısında tutulur; JSON yedeğe veya Gist dosyasına asla yüklenmez.)*

### Manuel Yedek (Token Kullanmak İstemezsen)
Aynı **💾** menüsündeki **⬇️ JSON Yedek İndir** ve **Yedekten Geri Yükle** araçlarıyla ilerlemeni dosya olarak da cihazlar arasında taşıyabilirsin.

---

## Adım 5 — Yeni Modül Eklendiğinde Telefonları Güncelleme

Çalışma alanına yeni kelime, okuma veya deneme modülü eklediğimizde bilgisayarda şu komutları çalıştırman yeterlidir:

```powershell
cd C:\yds
git add .
git commit -m "Yeni moduller eklendi"
git push
```

Yaklaşık 1 dakika içinde hem Android hem iOS uygulaman yeni modülleri otomatik alır.
