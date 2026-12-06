# CLAUDE.md

Bu dosya, Claude Code'un bu depoda çalışırken bilmesi gerekenleri özetler.

## Proje

yigitkarabiyik.com kişisel portfolyo sitesi. Create React App (react-scripts 5) ile
yazılmış tek sayfalık bir React 18 uygulaması; backend yok.

- Giriş noktası: `src/index.js` → `src/App.jsx`
- Bölümler `src/components/<isim>/<isim>.jsx` + aynı klasörde `<isim>.css` olarak durur
  (about, contact, experience, footer, header, nav, portfolio, services, testimonials).
- Görseller ve CV: `src/assets/`
- Global stil ve CSS değişkenleri: `src/index.css`
- Bağımlılıklar: `react-icons` (ikonlar), `swiper` (testimonials kaydırıcısı)
- `create_components.py`: bileşen iskeletlerini üreten eski bir yardımcı betik; günlük işte kullanılmaz.

## Komutlar

```bash
npm ci            # bağımlılıkları kur (package-lock.json'a sadık)
npm start         # geliştirme sunucusu, http://localhost:3000
npm run build     # production build -> build/
```

Kod ESLint uyarısı vermeden derlenir; derleme için düz `npm run build` yeterlidir,
`CI=false` gerekmez. `CI=true` ortamında CRA uyarıları hata saydığından yeni bir uyarı
derlemeyi durdurur: uyarıyı `eslint-disable` ile susturmak yerine kodda düzelt ve
`CI=true npm run build` ile kontrol et. Projede anlamlı bir test paketi yok.

## Navigasyon kuralı

`src/components/nav/nav.jsx` içindeki her `href="#<id>"` için ilgili bileşenin kök
`<section>` etiketinde `id="<id>"` bulunmalı. Bir bölüm eklenip kaldırıldığında ya da
adı değiştiğinde nav'ı da güncelle.

## Responsive tasarım

Ana breakpoint'ler bileşen CSS dosyalarında `max-width: 1024px` (tablet) ve
`max-width: 600px` (telefon); bazı bileşenlerde ek olarak `768px` ve `400px` var.
Stil değişikliklerinde bu genişliklerin hepsini kontrol et.

## Dağıtım (Hetzner)

Canlı ortam bir Hetzner sunucusunda Docker ile çalışır:

- `Dockerfile` iki aşamalı: `node:20-alpine` ile `npm run build`, ardından statik dosyalar
  `nginx:alpine` imajına kopyalanır.
- `nginx/nginx.conf` konteyner içindeki `server` bloğudur (port 80, SPA için
  `try_files ... /index.html`).
- `docker-compose.yml` konteyneri `portfolio` adıyla, yalnızca `127.0.0.1:3001` üzerinden
  yayınlar; dış dünyaya açılış sunucudaki reverse proxy üzerinden yapılır.
- Sunucuda güncelleme: `docker compose up -d --build`

`*.backup` dosyaları (Dockerfile, docker-compose.yml, nginx.conf) eski GCP dönemi
yapılandırmasının yedekleridir; build'de kullanılmazlar.

Depoda CI/CD iş akışı yok; `main`'e push otomatik deploy tetiklemez. Dağıtım sunucuda
elle yapılır (eski GCP/Cloud Run iş akışı kaldırıldı).

## Çalışma kuralları

- Commit mesajları Türkçe veya İngilizce olabilir; kısa ve ne yapıldığını anlatan cümleler kullan.
- `build/`, `node_modules/` ve `.env*` dosyalarını commit'leme.
- Sırları (API anahtarı, sunucu bilgisi) depoya yazma.
