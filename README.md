# موقع معاون | Muaaun

موقع تعريفي بصفحة واحدة (One-Page Website) لشركة معاون، مبني بـ HTML وCSS وJavaScript خام (بدون أي إطار عمل)، لذلك يعمل مباشرة بدون أي تثبيت أو بناء (build).

## هيكل الملفات

```
website/
├── index.html          الصفحة الرئيسية (كل الأقسام)
├── css/style.css        كل التنسيقات
├── js/main.js            التفاعل (القائمة، تبديل الأسعار، الظهور عند التمرير)
└── assets/               الشعار وأيقونات المتصفح
```

## المعاينة محلياً

افتح `index.html` مباشرة في أي متصفح، أو شغّل خادم محلي بسيط:

```bash
cd website
python3 -m http.server 8000
```

ثم افتح `http://localhost:8000` في المتصفح.

## رفعه على GitHub ونشره (GitHub Pages)

### 1. أنشئ مستودع (Repository) جديد على GitHub
اذهب إلى github.com → New repository → اختر اسم مثل `muaaun-website` → اجعله Public → لا تضف README أو .gitignore (موجودين هنا).

### 2. من جهازك، داخل مجلد `website`، نفّذ:

```bash
git init
git add .
git commit -m "الموقع الأول لمعاون"
git branch -M main
git remote add origin https://github.com/USERNAME/muaaun-website.git
git push -u origin main
```

استبدل `USERNAME` باسم المستخدم الخاص بك على GitHub، و`muaaun-website` باسم المستودع الذي أنشأته.

### 3. فعّل GitHub Pages

في صفحة المستودع على GitHub:
`Settings` → `Pages` (من القائمة الجانبية) → تحت `Build and deployment` اختر:
- **Source**: `Deploy from a branch`
- **Branch**: `main` و المجلد `/ (root)`
- اضغط `Save`

بعد دقيقة أو دقيقتين، سيظهر رابط الموقع أعلى نفس الصفحة بالشكل:

```
https://USERNAME.github.io/muaaun-website/
```

هذا هو رابط موقعك الجاهز — شاركه مباشرة.

### تحديث الموقع لاحقاً
أي تعديل على الملفات، ثم:
```bash
git add .
git commit -m "وصف التعديل"
git push
```
يحدّث الموقع تلقائياً خلال دقيقة أو دقيقتين.

## ربط دومين مخصص (اختياري)
لو تبي دومين خاص بدل `github.io`، من نفس صفحة `Settings → Pages`، أضف الدومين تحت `Custom domain`، وأضف سجل CNAME عند مزوّد الدومين يشير إلى `USERNAME.github.io`.
