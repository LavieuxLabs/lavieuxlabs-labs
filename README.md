# LavieuxLabs web sitesi

LavieuxLabs'ın Türkçe ve İngilizce kurumsal/proje sitesi. Next.js App Router üzerinde PharmaDeux CDSS, Shield, standart/reference sayfaları, ekip bilgileri, yasal metinler ve iletişim akışını yayınlar.

## Teknoloji

- Next.js 16 App Router ve React 19
- TypeScript, Tailwind CSS 4 ve Turbopack
- `next/font/local` ile repository içinden servis edilen IBM Plex Sans, IBM Plex Mono ve Newsreader
- Framer Motion ve Lucide React
- Resend REST API üzerinden iletişim e-postası teslimi

Node.js 20.9 veya üzeri ve npm kullanın.

## Dizin yapısı

```text
src/
  app/
    (tr)/                 # Varsayılan Türkçe rotalar: /, /about, /contact, ...
    en/                   # İngilizce rotalar: /en, /en/about, /en/contact, ...
    api/loi/route.ts      # İletişim formu POST endpoint'i
    fonts/                # Yerel font dosyaları ve OFL lisansları
    manifest.ts           # Web app manifest
    robots.ts             # robots.txt
    sitemap.ts            # İki locale için sitemap.xml
  views/                  # Locale prop'u alan paylaşılan sayfa görünümleri
  components/             # UI, simülatör, form ve site kabuğu bileşenleri
  i18n/                   # Locale, rota, canonical/hreflang ve metadata yardımcıları
  lib/                    # JSON-LD, site sabitleri, form doğrulama ve domain mantığı
  data/                   # Sürüm kontrollü proje metrikleri
scripts/
  update-metrics.mjs      # projectMetrics.json güncelleme aracı
```

Türkçe varsayılan locale'dir ve URL öneki kullanmaz. İngilizce aynı locale-bağımsız rotaları `/en` altında yayınlar. Her locale kendi root layout'una sahip olduğu için prerender edilen belgede doğru `lang`, canonical, hreflang ve OpenGraph locale değerleri bulunur.

Yeni statik sayfa eklerken `src/i18n/config.ts` içindeki `ROUTES`, `src/app/sitemap.ts` ayarları ve ilgili iki locale page dosyası birlikte güncellenmelidir.

## Kurulum ve geliştirme

```bash
npm ci
npm run dev
```

Geliştirme sunucusu varsayılan olarak `http://localhost:3000` adresinde çalışır.

## Ortam değişkenleri

Uygulama değişkenler olmadan yerel olarak build edilebilir. İletişim formunun e-posta teslimi için Resend değişkeni gerekir.

| Değişken | Zorunluluk | Açıklama |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | İsteğe bağlı | Canonical origin. Varsayılan: `https://lavieuxlabs.com`; sonda `/` kullanmayın. |
| `RESEND_API_KEY` | Production form teslimi için gerekli | Resend API anahtarı. Yoksa `/api/loi` doğrulanmış isteklerde `503` döner. |
| `RESEND_FROM` | İsteğe bağlı | Doğrulanmış gönderici. Varsayılan: `LavieuxLabs <pilot@lavieuxlabs.com>`. |
| `RESEND_API_URL` | Test/özel altyapı için isteğe bağlı | Resend endpoint override'ı. Varsayılan: `https://api.resend.com`. |
| `NEXT_PUBLIC_ANALYTICS_DOMAIN` | İsteğe bağlı | Plausible-compatible cookieless analytics domain'i. |
| `NEXT_PUBLIC_ANALYTICS_SRC` | İsteğe bağlı | Cookieless analytics script URL'si. Varsayılan: Plausible script'i. |
| `NEXT_PUBLIC_GA_ID` | İsteğe bağlı | `G-...` biçiminde GA4 ID. Cookieless sağlayıcı tanımlıysa kullanılmaz. |

Analytics yalnızca ziyaretçi analytics çerez kategorisine izin verdikten sonra yüklenir. Sağlayıcı değiştirildiğinde çerez politikası metni ve CSP kaynakları birlikte kontrol edilmelidir.

## İletişim formu akışı

1. `ContactForm` alanları tarayıcıda `src/lib/loi.ts` kurallarıyla doğrular.
2. Form JSON olarak `POST /api/loi` endpoint'ine gönderilir.
3. Route handler aynı doğrulama ve temizleme kurallarını sunucuda tekrar çalıştırır; content type, body boyutu, origin, honeypot ve mevcut hız limitini kontrol eder.
4. Geçerli talep düz metin e-posta olarak Resend'e iletilir. Kullanıcı e-postası `Reply-To` olur.
5. API anahtarı yoksa veya teslim başarısızsa form doğrudan `contact@lavieuxlabs.com` adresini kurtarma seçeneği olarak gösterir.

Form veya endpoint üzerinde çalışırken hasta verisi ya da gerçek fatura verisini test girdisi olarak kullanmayın.

## Doğrulama

Kaynak değişikliğinden sonra en az şu komutları çalıştırın:

```bash
npm run lint
npm run type-check
npm run build
npm audit
```

Production build dış Google Fonts ağına bağlanmaz; tüm fontlar `src/app/fonts` altından paketlenir.

Proje metriklerini güncellemek için:

```bash
npm run metrics:update -- --help
```

## SEO ve güvenlik yüzeyleri

- `src/i18n/metadata.ts`: canonical, hreflang ve locale'e özgü `og:url`
- `src/lib/structuredData.ts`: Organization, WebSite, proje, AboutPage, ContactPage ve standart JSON-LD grafikleri
- `src/app/manifest.ts`, `src/app/robots.ts`, `src/app/sitemap.ts`: metadata route'ları
- `next.config.ts`: CSP ve güvenlik başlıkları
- `src/app/.well-known/security.txt/route.ts`: RFC 9116 güvenlik iletişim kaydı

Güvenlik açığı bildirimleri `contact@lavieuxlabs.com` adresine gönderilebilir.
