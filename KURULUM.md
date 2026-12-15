# AniRare'i kendi sitende yayınlama (GitHub Pages)

Hepsi ücretsiz. Site `https://KULLANICIADIN.github.io/anirare/` adresinde açılır.

## 1. GitHub'a giriş (bir kere)

Terminalde:

```bash
gh auth login
```

GitHub.com → HTTPS → "Login with a web browser" seç, tarayıcıda onayla.

## 2. Siteyi GitHub'a gönder

Repo oluşturma, gönderme ve GitHub Pages'i açma adımlarını Claude yapar.
Güncelleme sonrası her `git push` ile site 1–2 dakikada yenilenir.

## 3. Supabase (skor tablosu, öneri kutusu, online odalar)

1. https://supabase.com → ücretsiz hesap aç → **New project** (bölge: Frankfurt / Central EU).
2. Sol menü **SQL Editor** → **New query** → `supabase.sql` dosyasının içeriğini yapıştır → **Run**.
3. **Authentication → Sign In / Providers** → **Allow anonymous sign-ins** açık olsun → Save.
   (Oyuncular hesap açmadan, arka planda anonim kimlikle skor ve mesaj gönderir.)
4. **Project Settings → API**: **Project URL** ve **anon public** anahtarını Claude'a ver
   ya da `config.js` içindeki iki boşluğa yapıştırıp push et.
   Bu anahtar herkese açık olacak şekilde tasarlanmıştır; `service_role` anahtarını asla verme veya koyma.

Gelen mesajları okumak: Supabase → **Table Editor → feedback**.
Skor tablosunu düzeltmek / silmek: **Table Editor → leaderboard**.

## Alan adı (isteğe bağlı)

anirare.com gibi bir alan adı alırsan: repo → **Settings → Pages → Custom domain**.

## Notlar

- Ücretsiz GitHub hesabında Pages için repo herkese açık (public) olmalı; oyunun kodu ve verisi görünür olur.
- Skorlar tarayıcıdan gönderildiği için hileye tamamen kapalı değil; tuhaf bir skoru Table Editor'dan silebilirsin.
- Online oda bağlantıları `siteadresi/?room=ABCD` şeklinde çalışır.
