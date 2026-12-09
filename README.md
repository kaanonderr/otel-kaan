# Otel Kaan · kurulum

Build adımı yok: düz HTML, CSS ve JavaScript (ES modülleri). Veritabanı ve giriş için Firebase kullanılıyor (ücretsiz Spark planı yeterli).

```
otel-kaan/
├─ index.html
├─ firestore.rules        ← Firestore güvenlik kuralları
└─ assets/
   ├─ config.js           ← Firebase bilgilerini ve admin e-postanı buraya yaz
   ├─ app.js              ← arayüz ve tüm bölümler
   ├─ data.js             ← Firebase / demo veri katmanı
   ├─ content.js          ← filmler, kurallar, adımlar (metinleri buradan değiştir)
   ├─ floor.js            ← şematik kat planı ve yatak yerleri
   ├─ imdb.js             ← IMDb film arama
   ├─ passport.js         ← basılı pasaport ve oda anahtarı kartı
   ├─ qr.js               ← QR kodu üretici (MIT, Kazuhiko Arase)
   └─ app.css
```

## 0. Önce demo modunda dene

`config.js` boşken site **demo modunda** çalışır: veriler sadece o tarayıcıda tutulur, her yeni sekme ayrı bir misafir gibi davranır.

ES modülleri `file://` ile açılmaz, küçük bir sunucu gerekir:

```bash
cd otel-kaan
npx serve .            # ya da: python3 -m http.server 8080
```

- Misafir girişi: davet kodu `DEMO2026`
- Yönetim: adres sonuna `#/admin` ekle, şifre `demo`
- Yönetim → Veri → **Örnek misafirler ekle** ile dolu hâlini görebilirsin.

## 1. Firebase projesi

1. https://console.firebase.google.com → **Proje oluştur** (Google Analytics kapalı kalabilir).
2. **Authentication → Başlayın → Sign-in method**
   - **Anonymous** (Anonim): etkinleştir. Misafirler hesap açmadan bu yolla girer.
   - **Google**: etkinleştir (destek e-postası olarak kendi adresini seç). Yönetim paneline sadece senin Google hesabınla girilir.
3. **Authentication → Settings → Authorized domains**: sitenin yayınlanacağı alan adını ekle (ör. `kullaniciadin.github.io`).
4. **Firestore Database → Create database** → *production mode* → konum olarak Avrupa (ör. `eur3`).
5. **Firestore → Rules**: `firestore.rules` dosyasının içeriğini yapıştır, içindeki `ADMIN_EMAIL` yazısını yönetici Google hesabının e-postasıyla değiştir → **Publish**.
6. **Proje ayarları (dişli) → General → Your apps → Web (`</>`)** ile bir web uygulaması ekle. Verilen `firebaseConfig` değerlerini `assets/config.js` içindeki `firebase` alanına kopyala, `adminEmail` alanına da aynı Google e-postasını yaz.

> `config.js` içindeki Firebase anahtarları gizli değildir; tarayıcıya zaten gider. Güvenliği `firestore.rules` sağlar.

## 2. Yayınla

Herhangi bir statik barındırma olur:

- **GitHub Pages**: klasörü bir GitHub reposuna gönder → *Settings → Pages → Deploy from a branch → main / (root)*.
- **Vercel**: klasörde `npx vercel --prod` (ilk seferde giriş ister), ya da repoyu Vercel'de *Import Project* ile aç.
- **Netlify Drop** (en kolayı): https://app.netlify.com/drop adresine `otel-kaan` klasörünü sürükle-bırak.
- **Firebase Hosting**: `npx firebase-tools init hosting` → `npx firebase-tools deploy`.

Yayın adresinin **Authentication → Settings → Authorized domains** listesinde olduğundan emin ol; yoksa Google ile giriş açılmaz.

## 3. İlk ayarlar (site açıldıktan sonra)

1. `https://senin-adresin/#/admin` → **Google ile giriş yap** (config ve kurallardaki hesapla). Senin için otomatik bir "Ev sahibi" profili açılır.
2. **Yönetim → Davet kodları** → bir kod oluştur (ör. `KAAN-2512`). "Kopyala" butonu link ile kodu birlikte kopyalar.
3. **Yönetim → Ayarlar**: son zil saati (15:10), buluşma noktası, yol süreleri (toplu taşıma 40 dk, taksi 20 dk), kontenjan (6), taksi başı ücret, **güzergah notu**. Güzergah notunu sadece davetliler görür; adres ve hat bilgisini kodun içine yazma, buraya yaz. Zorunlu pasaport adımlarını ve kapatmak istediğin yatak yerlerini de buradan seçersin.
4. **Yönetim → Görevler** → *Varsayılan görevleri ekle*.
5. Linki ve davet kodunu WhatsApp grubuna at.

## Nasıl işliyor?

- Misafir davet koduyla kayıt açar (hesap gerekmez; kayıt o cihazda tutulur).
- **Pasaport**: zorunlu adımların hepsi bitmeden *Rezervasyonu gönder* butonu açılmaz. Adımlar: profil, kat planından yatak yeri, ulaşım, film oyu, yemek, minibar, müzik, lobi, kurallar. Her sayfanın üstündeki **İlerle** tuşu sıradaki eksik adıma götürür.
- Gönderilen talep **Yönetim → Rezervasyonlar**'a düşer: *Onayla*, *Reddet ve sil* ya da *Engelle*. Reddedilen kişinin kaydı, yatak yeri ve özel bilgileri silinir. Engellenen cihaz tekrar kayıt açamaz.
- Misafir listesinde sadece onaylılar görünür. Alerji ve "Kaan'a not" alanlarını sadece sen görürsün.
- Bir davet kodunu silersen o kodla yeni kayıt açılamaz (mevcut kayıtlar kalır).
- **Basılı pasaport**: Yönetim → Rezervasyonlar'da onaylı misafir için *Pasaportu yazdır* ya da *Tümünü yazdır*. A4, çift taraflı, kısa kenardan çevir; ortadan katla, zımbala. Son sayfada oda anahtarı kartları var. Misafir isterse Pasaport sayfasından fotoğraf yükler; fotoğrafı sadece o ve sen görürsün.
- **Kapıda giriş**: pasaporttaki QR'ı yönetici girişli telefonla okut; misafir “giriş yaptı” olur ve sitedeki pasaportuna damga basılır.

## Metinleri ve planı değiştirmek

- Film listesi, kurallar, SSS, bavul listesi, minibar kalemleri: `assets/content.js`
- Yatak yerleri ve kat planı: `assets/floor.js` (`SPOTS` dizisi; koordinatlar 1000×960'lık bir tuvalde)
- Renkler ve tasarım: `assets/app.css` başındaki değişkenler

## Sınırlar

- Misafir kaydı o tarayıcıya bağlıdır. Tarayıcı verisini silen ya da başka cihazdan giren kişi yeni kayıt açar; eskisini Yönetim'den silebilirsin.
- Firebase Spark planının günlük okuma/yazma limitleri bu boyuttaki bir grup için fazlasıyla yeterli.

## Yayınlamadan önce

`python3 tools/stamp.py` çalıştır: CSS ve JS adreslerine içerik özeti ekler, telefonlar eski dosyaları önbellekten kullanmaz.
