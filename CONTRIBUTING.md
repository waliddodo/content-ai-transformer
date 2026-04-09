# دليل المساهمة في Content AI Transformer

شكراً لاهتمامك بالمساهمة في Content AI Transformer! هذا الدليل سيساعدك على فهم عملية المساهمة.

## 📋 قواعد السلوك

نحن ملتزمون بتوفير بيئة ترحيبية وآمنة لجميع المساهمين. يرجى:
- احترام جميع المساهمين
- تقبل النقد البناء
- التركيز على ما هو الأفضل للمجتمع

## 🐛 الإبلاغ عن الأخطاء

إذا وجدت خطأ، يرجى فتح **GitHub Issue** مع:
- وصف واضح للمشكلة
- خطوات إعادة إنتاج الخطأ
- السلوك المتوقع والفعلي
- لقطات شاشة إن أمكن

## 💡 اقتراح ميزات جديدة

لاقتراح ميزة جديدة:
1. افتح **GitHub Issue** مع العنوان `[Feature Request]`
2. اشرح الميزة والفائدة
3. قدم أمثلة إن أمكن

## 🔧 عملية المساهمة

### 1. إعداد البيئة

```bash
# استنسخ المستودع
git clone https://github.com/yourusername/content-ai-transformer.git
cd content_ai_transformer

# أنشئ فرعاً جديداً
git checkout -b feature/your-feature-name
```

### 2. إجراء التغييرات

- اتبع معايير الكود الموجودة
- استخدم TypeScript للأمان
- أضف تعليقات واضحة للكود المعقد

### 3. الاختبار

```bash
# تشغيل جميع الاختبارات
pnpm test

# تشغيل اختبارات محددة
pnpm test -- file.test.ts

# التحقق من الأخطاء
pnpm check
```

### 4. Commit والـ Push

```bash
# أضف التغييرات
git add .

# Commit مع رسالة واضحة
git commit -m "feat: add amazing feature"

# Push إلى فرعك
git push origin feature/your-feature-name
```

### 5. فتح Pull Request

1. انتقل إلى GitHub
2. افتح Pull Request من فرعك إلى `main`
3. اشرح التغييرات والفائدة
4. انتظر المراجعة

## 📝 معايير الكود

### TypeScript
- استخدم `strict: true` في `tsconfig.json`
- تجنب `any` قدر الإمكان
- أضف أنواع واضحة للدوال

### React
- استخدم Hooks بدلاً من Class Components
- استخدم `const` بدلاً من `let`
- أضف JSDoc للمكونات المعقدة

### Styling
- استخدم Tailwind CSS فقط
- تجنب CSS مخصص إلا عند الضرورة
- استخدم المتغيرات المعرّفة في `index.css`

### الاختبارات
- اكتب اختبارات لكل ميزة جديدة
- استخدم `describe` و `it` لتنظيم الاختبارات
- استهدف تغطية 80%+ من الكود

## 🎯 أولويات المساهمة

نركز على:
1. **إصلاح الأخطاء** - أولوية عالية
2. **تحسينات الأداء** - أولوية متوسطة
3. **ميزات جديدة** - أولوية متوسطة
4. **تحسينات التوثيق** - أولوية منخفضة

## 📚 الموارد المفيدة

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [tRPC Documentation](https://trpc.io/docs)

## ❓ الأسئلة

إذا كان لديك أسئلة:
1. تحقق من [README](README.md)
2. ابحث عن [GitHub Issues](../../issues)
3. افتح [GitHub Discussion](../../discussions)

---

شكراً لمساهمتك! 🙏
