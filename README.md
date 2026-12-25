# 🚀 CV & PDF Studio — Global Career & Document Suite

<div align="center">

![CV & PDF Studio Landing](assets/v2_landing_ar.png)

**منصة متكاملة مجانية 100% لإنشاء السيرة الذاتية بـ 15 قالباً عالمياً غير متكرر + خطاب التقديم + استوديو PDF كامل بـ 7 أدوات محلية**  
*100% Free & Private Client-Side Career & PDF Suite — Arabic (RTL) & English (LTR) — Dark/Light Mode & Installable PWA*

🔗 **Live App:** [https://cv.iraqrun.com/](https://cv.iraqrun.com/)

</div>

---

## ✨ What's Inside / أبرز الإمكانيات

### 1. 📄 Global CV Studio (15 Zero-Duplicate Architectures)
قوالب مستوحاة من أفضل المنصات العالمية (**Novorésumé، Enhancv، FlowCV، Kickresume، Canva، Harvard/FAANG**) بهياكل معمارية مختلفة كلياً:

| التصنيف | القوالب |
| :--- | :--- |
| **🏆 Global Pro (6)** | `Nova Split` (أسلوب Novorésumé) • `Metric Pro` (أسلوب Enhancv مع بطاقات KPI) • `Stockholm Minimal` (أسلوب FlowCV 30/70) • `Ribbon Hero` • `Executive Pro` • `Bento Modular` |
| **🎨 Creative & Tech (6)** | `Kinetic Timeline` (أسلوب Kickresume) • `Cyber Terminal` (IDE + Git) • `Adeline Agency` • `Ackerman Studio` (Brutalist) • `Yonne Editorial` • `Sage Boutique` (Arch Portrait) |
| **🚫 No Photo — ATS (3)** | `ATS Clean` • `Ivy League ATS` (Harvard Serif) • `Silicon Metro ATS` (FAANG Shaded Bars) |

- **شريط تحكم جانبي بأسلوب FlowCV:** تغيير شكل الصورة (`دائري / مستدير / قوس / مربع / إخفاء`)، كثافة التباعد، حجم الخط، والألوان.
- **📊 فاحص ATS حي (Live ATS Score):** تقييم مباشر من 100 مع نصائح عملية فورية.
- **📱 رمز QR ذكي داخل السيرة:** يولّد QR Code محلياً لرابط LinkedIn أو الواتساب أو معرض الأعمال.
- **✉️ منشئ خطاب التقديم (Cover Letter):** يطابق ألوان وبيانات سيرتك تلقائياً وجاهز للطباعة A4.

### 2. 🧰 All-in-One Client-Side PDF Studio (7 Free Local Tools)
تعمل جميع الأدوات **100% داخل المتصفح** بخصوصية كاملة (ملفاتك لا تُرفع لأي سيرفر):
1. **🖼️ Images → PDF:** تحويل صور JPG/PNG/WebP مع إعادة الترتيب والتدوير والهوامش ومقاسات A4/Letter/Fit.
2. **📝 Word / Excel / Text → PDF:** تحويل ملفات `.docx` و `.xlsx/.csv` والنصوص العربية والإنجليزية إلى PDF أنيق.
3. **🔗 Merge PDF:** دمج عدة ملفات PDF في ملف واحد.
4. **✂️ Split & Rotate PDF:** معاينة الصفحات بصرياً واختيار وتدوير واستخراج الصفحات المطلوبة.
5. **📸 PDF → Images:** تحويل صفحات أي PDF إلى صور PNG عالية الدقة.
6. **✍️ Sign PDF:** رسم توقيعك الإلكتروني بالماوس أو اللمس ووضعه وسحبه على أي صفحة PDF.
7. **📦 Smart Career Pack:** تجميع سيرتك الذاتية + خطاب التقديم + صور شهاداتك في ملف PDF واحد جاهز للإرسال.

---

## 📸 Screenshots / لقطات من النسخة الجديدة

| الواجهة الرئيسية (عربي) | Landing Page (English) |
| :---: | :---: |
| ![Landing AR](assets/v2_landing_ar.png) | ![Landing EN](assets/v2_landing_en.png) |

| 🔹 Nova Split (Novorésumé) | ⚡ Metric Pro (Enhancv KPIs) |
| :---: | :---: |
| ![Nova Split](assets/v2_theme_nova.png) | ![Metric Pro](assets/v2_theme_metric.png) |

| 🎯 Stockholm Minimal (FlowCV) | 🎨 Kinetic Timeline (Kickresume) |
| :---: | :---: |
| ![Stockholm](assets/v2_theme_stockholm.png) | ![Kinetic](assets/v2_theme_kick.png) |

| 🧰 استوديو PDF (7 أدوات) | ✉️ خطاب التقديم المتطابق |
| :---: | :---: |
| ![PDF Studio](assets/v2_pdf_studio.png) | ![Cover Letter](assets/v2_cover.png) |

---

## 🏗️ Project Structure
```text
d:\CV\
├── index.html          # Main App Shell (Landing + CV Studio + Cover Letter + PDF Studio)
├── manifest.json       # PWA Manifest
├── sw.js               # Offline-First Service Worker
├── css/
│   ├── app.css         # Obsidian Glow Design System + Dark/Light Mode + PDF Studio UI
│   └── templates.css   # 15 Distinct Global CV Templates + Cover Letter + A4 Print CSS
├── js/
│   ├── i18n.js         # Complete Arabic (RTL) & English (LTR) Dictionary + Samples
│   ├── templates.js    # 15 Template Registry + Mini Previews + Live ATS Score + QR
│   ├── cv-editor.js    # FlowCV Sidebar Controls + Cover Letter + Auto-Save + PWA
│   └── pdf-studio.js   # 7 Client-Side PDF Tools (pdf-lib, PDF.js, jsPDF, Mammoth, SheetJS)
└── assets/             # Screenshots & Open Graph Images
```

## 📄 License
Made with ❤️ by [sadoonzangana-glitch](https://github.com/sadoonzangana-glitch) — Hosted free on [cv.iraqrun.com](https://cv.iraqrun.com/).
