# Müzehhibe Süreyya Alper Kişisel Web Sitesi

Next.js 16 + Payload CMS 3 (PostgreSQL). Tüm sayfalar Türkçe (`/`), İngilizce (`/en`) ve Arapça (`/ar`) olarak veritabanından statik/önbellekli üretilir; yönetim paneli `/admin` altındadır.

| Sayfa | Türkçe / İngilizce-Arapça yol | Panelde |
| --- | --- | --- |
| Ana Sayfa | `/` · `/en` · `/ar` | Ana sayfa, Eserler (`Ana sayfada göster`), Hayatı ve Hakkında, Dersler |
| Hakkında / Hayatı | `/hayati` · `/en/biography` · `/ar/biography` | Hayatı ve Hakkında, Hocalar ve İcazet |
| Eserler | `/eserler` · `/en/works` · `/ar/works`, detay `/eserler/<slug>` | Eserler, Sanat Dalları ve Teknikler, Eser Türleri |
| İletişim | `/iletisim` · `/en/contact` · `/ar/contact`, aydınlatma `/iletisim/aydinlatma` | İletişim, Site ayarları |

## Kurulum (Yerel)

```sh
createdb sureyyaalper
createdb sureyyaalper_test
cp .env.example .env   # DATABASE_URL, PAYLOAD_SECRET, SEED_ADMIN_* değerlerini doldurun
pnpm install
pnpm generate:types
pnpm generate:importmap
pnpm seed              # mevcut içerikleri, biyografiyi ve yönetici kullanıcıyı yükler
pnpm dev
```

Site: <http://localhost:3000> · Yönetim Paneli: <http://localhost:3000/admin>

## Ortam Değişkenleri

| Değişken | Açıklama |
| --- | --- |
| `DATABASE_URL`, `PAYLOAD_SECRET` | PostgreSQL bağlantısı ve Payload gizli anahtarı (zorunlu) |
| `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD` | `pnpm seed` tarafından oluşturulan ilk yönetici hesabı |
| `SITE_URL` | Kanonik site adresi (sitemap, robots, ısıtma; Vercel'de otomatik belirlenir) |
| `BLOB_READ_WRITE_TOKEN` | Ayarlıysa görseller Vercel Blob'a yüklenir; değilse `public/media` |
| `RESEND_API_KEY`, `RESEND_FROM` | İletişim formu e-posta gönderimi (Resend) |
