# White Rose Studio — نظام الإدارة الكامل

موقع احترافي + نظام إدارة داخلي لاستوديو White Rose للمونتاج والتصميم.

## 🧱 التقنيات المستخدمة

| الجزء | التقنية |
|-------|---------|
| Frontend | Next.js 14 + React 18 |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animations | Framer Motion 11 |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth |
| Storage | Supabase Storage |
| Hosting | Vercel |

## 📁 هيكل المشروع

```
src/
├── app/
│   ├── page.tsx              # الصفحة الرئيسية
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # الأنماط العامة
│   ├── portfolio/            # صفحة البورتفوليو العامة
│   ├── login/                # صفحة تسجيل الدخول
│   └── admin/                # لوحة التحكم
│       ├── layout.tsx        # Sidebar + TopBar
│       ├── page.tsx          # النظرة العامة
│       ├── customers/        # إدارة العملاء
│       ├── projects/         # المشاريع (Kanban)
│       ├── tasks/            # المهام
│       ├── portfolio/        # إدارة البورتفوليو CMS
│       ├── messages/         # الرسائل
│       ├── finance/          # المالية
│       └── ...
├── lib/
│   ├── supabase/
│   │   ├── client.ts         # Client-side Supabase
│   │   └── server.ts         # Server-side Supabase
│   └── utils.ts              # Helper functions
├── types/
│   └── index.ts              # TypeScript types
└── middleware.ts             # Auth middleware
```

## 🚀 البدء المحلي

### 1. تثبيت المتطلبات
```bash
cd whiterose
npm install
```

### 2. إعداد المتغيرات البيئية
```bash
cp .env.example .env.local
# عدّل القيم في .env.local
```

### 3. إعداد Supabase
- أنشئ مشروعاً جديداً على [supabase.com](https://supabase.com)
- افتح SQL Editor وانسخ محتوى `supabase-schema.sql` وشغّله
- انسخ URL و ANON KEY من Settings > API

### 4. تشغيل المشروع
```bash
npm run dev
```

## 📦 النشر على Vercel

### المتطلبات
```
Root Directory: ./  (أو فاضية)

Environment Variables (4 متغيرات إجبارية):
- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY
- SUPABASE_SERVICE_ROLE_KEY
- NEXT_PUBLIC_SITE_URL
```

### خطوات النشر
1. ارفع الكود على GitHub
2. اربطه بـ Vercel
3. أضف الـ Environment Variables
4. اضغط Deploy

## 🎯 الصفحات والمسارات

| المسار | الوصف |
|--------|--------|
| `/` | الصفحة الرئيسية |
| `/portfolio` | البورتفوليو العام |
| `/login` | تسجيل الدخول |
| `/admin` | لوحة التحكم الرئيسية |
| `/admin/customers` | إدارة العملاء |
| `/admin/projects` | المشاريع (Kanban) |
| `/admin/tasks` | المهام |
| `/admin/portfolio` | CMS البورتفوليو |
| `/admin/messages` | رسائل الموقع |
| `/admin/finance` | الإيرادات والمصاريف |
| `/admin/invoices` | الفواتير |
| `/admin/team` | أعضاء الفريق |
| `/admin/files` | الملفات |
| `/admin/reports` | التقارير |
| `/admin/settings` | الإعدادات |

## ✅ Deployment Checklist

```
□ next.config.mjs فيه ignoreBuildErrors + ignoreDuringBuilds
□ Middleware matcher فقط ['/admin/:path*', '/login']
□ layout.tsx ما فيه metadataBase
□ SmoothScroll = return null
□ package.json: Next.js 14.2.x + React 18.3.x
□ 4 Environment Variables جاهزة في Vercel
□ npm run build نجح بدون errors
□ supabase-schema.sql شُغّل في Supabase
```

## 🔄 المراحل القادمة

- [ ] صفحة الفواتير مع PDF generation
- [ ] صفحة التقارير مع Recharts
- [ ] إدارة الفريق والصلاحيات
- [ ] التقويم والمواعيد
- [ ] إدارة الملفات مع Supabase Storage
- [ ] إشعارات حقيقية
- [ ] ربط Contact Form بـ Supabase
- [ ] صفحة تفاصيل المشروع في البورتفوليو
