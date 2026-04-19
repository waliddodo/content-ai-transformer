# نشر على Cloudflare Pages

## 📋 الخطوات السريعة

### 1. بناء الـ Frontend فقط

```bash
pnpm build:frontend
```

**Output:** `dist/frontend/`

### 2. نشر على Cloudflare Pages

**الخيار A: استخدام Wrangler CLI**

```bash
# تثبيت Wrangler (إذا لم يكن مثبتاً)
npm install -g wrangler

# تسجيل الدخول
wrangler login

# نشر المشروع
wrangler pages deploy dist/frontend
```

**الخيار B: استخدام GitHub Actions**

1. ادفع الكود إلى GitHub
2. اذهب إلى Cloudflare Pages
3. اختر "Connect to Git"
4. اختر المستودع
5. في Build settings:
   - **Build command:** `pnpm build:frontend`
   - **Build output directory:** `dist/frontend`
   - **Node version:** 18+

### 3. التحقق من النشر

- [ ] الموقع يفتح بدون أخطاء 404
- [ ] جميع الروابط تعمل (Home, Editor, Dashboard, Calendar)
- [ ] الصور تظهر بشكل صحيح
- [ ] الـ RTL (العربية) تعمل بشكل صحيح

---

## 🔧 التكوين

### ملفات مهمة:

| الملف | الوصف |
|------|-------|
| `vite.frontend.config.ts` | Vite config للـ frontend فقط |
| `client/public/_redirects` | قواعد إعادة التوجيه (SPA routing) |
| `wrangler.toml` | تكوين Cloudflare Pages |
| `package.json` | `build:frontend` script |

### قواعس الـ Routing:

```
/* /index.html 200
```

هذا يضمن أن جميع الطلبات تذهب إلى `index.html` (SPA routing)، بدون 404 errors.

---

## 📦 ما يتم نشره؟

```
dist/frontend/
├── index.html
├── assets/
│   ├── main-xxxxx.js
│   ├── main-xxxxx.css
│   └── ...
├── _redirects
└── public/
    └── (static assets)
```

---

## ⚙️ متغيرات البيئة

إذا كان التطبيق يحتاج إلى متغيرات بيئة (مثل API URL):

1. في Cloudflare Pages dashboard
2. اذهب إلى Settings → Environment variables
3. أضف المتغيرات (مثل `VITE_API_URL`)

---

## 🚀 أوامر مفيدة

```bash
# بناء فقط
pnpm build:frontend

# معاينة محلية
pnpm preview:frontend

# بناء + نشر مباشرة
pnpm build:frontend && wrangler pages deploy dist/frontend

# مسح الـ build السابق
rm -rf dist/frontend
```

---

## ❓ استكشاف الأخطاء

### مشكلة: 404 على جميع الروابط

**الحل:** تأكد من وجود `_redirects` في `dist/frontend/`

```bash
ls -la dist/frontend/_redirects
```

### مشكلة: الصور لا تظهر

**الحل:** تأكد من أن `client/public/` موجود في الـ build

```bash
ls -la dist/frontend/
```

### مشكلة: الـ CSS لا يعمل

**الحل:** تأكد من أن Tailwind CSS مُضمن في الـ build

```bash
grep -r "tailwindcss" dist/frontend/assets/
```

---

## 📚 مراجع

- [Cloudflare Pages Docs](https://developers.cloudflare.com/pages/)
- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/)
- [SPA Routing](https://developers.cloudflare.com/pages/platform/serving-pages/#single-page-application-spa-routing)
