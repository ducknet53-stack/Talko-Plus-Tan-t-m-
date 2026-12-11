# Talko Plus — Tanıtım Sitesi

Talko ana uygulamasından tamamen bağımsız, statik tanıtım sitesi.
Hedef adres: https://plus.talko.devs.surf/

## Yapı
- `index.html` — tek sayfa tanıtım
- `assets/styles.css` — tüm tasarım (harici font/script yok)
- `assets/main.js` — tema seçimi + kaydırma animasyonları
- `favicon.svg`, `robots.txt`, `sitemap.xml`
- `render.yaml` — Render Static Site tanımı

## Render yayınlama
- Servis türü: **Static Site**
- Build Command: *(boş bırak — build adımı yok)*
- Publish Directory: `.` (kök dizin)

## Domain (plus.talko.devs.surf)
1. Render panelinde servise `plus.talko.devs.surf` özel alan adını ekle.
2. DNS sağlayıcında (devs.surf nerede yönetiliyorsa) şu kaydı oluştur:
   - Tür: `CNAME`
   - Ad / Host: `plus.talko` (sağlayıcı tam alan adı isterse: `plus.talko.devs.surf`)
   - Hedef / Value: Render'ın verdiği adres (örn. `talko-plus.onrender.com`)
3. Render, DNS doğrulandıktan sonra HTTPS sertifikasını otomatik verir.

Not: Talko Plus henüz satışta değildir; sitede ödeme/abonelik/fiyat yoktur.
