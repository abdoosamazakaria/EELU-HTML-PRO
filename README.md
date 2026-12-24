# AURELLE Jewellery Store

## تقسيمة المشروع

```text
HTML/
├── index.html              الصفحة الرئيسية
├── README.md               دليل المشروع
├── .htaccess               إعدادات سيرفر Apache (ملكش دعوة بيه)
│
├── pages/                  الصفحات الداخلية
│   ├── login.html          تسجيل الدخول
│   ├── register.html       تسجيل حساب جديد
│   ├── contact.html        اتصل بنا
│   ├── about.html          من نحن (فيها فيديو وصوت وجزء بالإنجليزي)
│   ├── rings.html          منتجات: خواتم
│   ├── bands.html          منتجات: دبل
│   ├── men.html            منتجات: رجالي
│   ├── product.html        تفاصيل منتج
│   └── cart.html           حقيبة التسوق
│
├── include/
│   ├── css/
│   │   ├── style.css       التنسيق المشترك (الهيدر، الفوتر، الأزرار، الكروت، الفورم) + الرئيسية
│   │   ├── login.css       ولكل صفحة ملف بنفس اسمها...
│   │   ├── register.css
│   │   ├── contact.css
│   │   ├── about.css
│   │   ├── rings.css
│   │   ├── bands.css
│   │   ├── men.css
│   │   ├── product.css
│   │   └── cart.css
│   └── js/
│       └── script.js       ملف الجافا سكربت الوحيد لكل الصفحات
│
└── assets/
    ├── fonts/              الخطوط
    ├── icons/              الأيقونات
    ├── media/              الفيديو والصوت (aurelle.mp4 و aurelle.mp3)
    └── images/
        ├── products/       صور المنتجات
        └── sliders/        صور السلايدر
```

كل صفحة بتربط ملفين CSS: `style.css` الأول (المشترك)، وبعده ملف الصفحة:

```html
<link rel="stylesheet" href="../include/css/style.css" />
<link rel="stylesheet" href="../include/css/rings.css" />
```

الهيدر والفوتر متكررين بنفس الشكل في كل الصفحات، فلو غيرت فيهم حاجة غيّرها في كل الصفحات.

## إضافة صفحة جديدة

كل صفحة داخلية تتحط في فولدر `pages`، ويكون ليها ملف CSS منفصل عشان نقلل التعارض بين شغل الفريق.

مثال:

```text
pages/products.html
include/css/products.css
```

اربط ملف CSS داخل الصفحة بالشكل ده:

```html
<link rel="stylesheet" href="../include/css/products.css" />
```

المسارات داخل صفحات `pages` بتبدأ بـ`../`:

```html
<a href="../index.html">الرئيسية</a>
<img src="../assets/images/products/gold-ring/01.jpg" alt="خاتم ذهبي" />
```

أما المسارات داخل `index.html` مش محتاجة `../`:

```html
<img src="assets/images/products/gold-ring/01.jpg" alt="خاتم ذهبي" />
```

## قواعد شغل الفريق

- كل شخص يشتغل على ملف HTML وملف CSS خاصين بصفحته.
- متعدّليش `style.css` إلا لو التعديل مشترك بين كل الصفحات أو في الصفحة الرئيسية.
- حط الصفحات داخل `pages` فقط.
- حط الصور والخطوط والأيقونات داخل `assets`، مش جنب ملفات HTML.
- استخدم أسماء ملفات إنجليزية صغيرة ومن غير مسافات.
- استخدم الشرطة `-` بين الكلمات، مثال: `product-details.html`.
- متغيرش اسم ملف أو فولدر مش مسؤول عنه قبل ما تنسق مع الفريق.
- اعمل Pull قبل بداية الشغل لتقليل تعارضات Git.

## ترتيب الصفحة الرئيسية

ملف `index.html` يحتوي على:

1. شريط الإعلان.
2. الهيدر والقائمة.
3. الجزء الرئيسي `Hero`.
4. خدمات المتجر.
5. المجموعات.
6. أحدث المنتجات.
7. حكاية البراند.
8. الاشتراك بالبريد.
9. الفوتر.

## الخطوط

الخطوط موجودة محليًا داخل `assets/fonts`، ومربوطة في أول ملف `style.css` بـ`@font-face`.

| الخط | الاستخدام |
|---|---|
| Noto Kufi | النصوص والعناوين العربية |
| Manrope | الحروف والأرقام الإنجليزية جوه النص |
| Cormorant | اسم البراند AURELLE |

```css
body {
  font-family: "Noto Kufi", Manrope, Tahoma, Arial, sans-serif;
}
```

لو صفحة جديدة ليها ملف CSS خاص بيها، انسخ جزء `@font-face` من أول `style.css` في أول الملف الجديد.

## الأوزان

- `normal`: النص العادي (ملف 400).
- `bold`: العناوين والنص الأوضح (ملف 600).

## الألوان الأساسية

استخدم الألوان دي في كل الصفحات عشان شكل المتجر يفضل موحد:

| اللون | الكود | الاستخدام |
|---|---|---|
| فحمي | `#242220` | النصوص، الأزرار، والفوتر |
| أبيض | `#FFFFFF` | الخلفيات والنص الفاتح |
| كريمي | `#F7F3ED` | خلفيات الأقسام |
| ذهبي | `#9B7A45` | اللمسات وحالة Hover |
| رمادي غامق | `#4C4945` | النصوص الثانوية |
| بيج فاتح | `#E3DDD4` | الحدود والفواصل |
| رمادي بيج | `#EBE7E0` | خلفيات الصور |

كل الألوان تكتب بصيغة Hex.

## أحجام الخطوط المقترحة

| العنصر | الحجم |
|---|---:|
| النص العادي | `14px` |
| النص الصغير | من `8px` إلى `12px` |
| اسم المنتج | من `15px` إلى `17px` |
| عنوان الكارت | `20px` |
| عنوان القسم | من `38px` إلى `50px` |
| العنوان الرئيسي | من `44px` إلى `74px` |

استخدم `px` للأحجام والمسافات الثابتة، وجرّب النتيجة على الموبايل بعد أي تعديل.

## إضافة صور المنتجات

كل منتج يكون له فولدر منفصل داخل `assets/images/products`:

```text
assets/images/products/gold-ring/
├── 01.jpg
└── 02.jpg
```

- اسم فولدر المنتج يكون مختصر وبالإنجليزي.
- الصور تتسمى `01.jpg` و`02.jpg` وهكذا.
- اكتب وصف مناسب داخل `alt`.
- متستخدمش مسار من جهازك الشخصي داخل HTML.

## الأيقونات

الأيقونات موجودة داخل `assets/icons` بصيغة SVG.

```html
<img src="../assets/icons/search.svg" alt="بحث" />
```

لو الأيقونة للزينة فقط، استخدم `alt=""`.

## قواعد HTML

- الصفحة العربية تبدأ بـ`<html dir="rtl">`.
- استخدم عنوان `h1` واحد فقط في الصفحة.
- استخدم `h2` لعناوين الأقسام و`h3` للعناصر داخلها.
- خلي كل صورة مهمة لها وصف `alt`.
- استخدم عناصر المحاضرة: `header` و`nav` و`section` و`article` و`aside` و`footer`.
- تقسيم الأعمدة (كروت جنب بعض) بيكون بـ`table` و`tr` و`td` زي مثال المحاضرة.
- لا تكتب CSS داخل ملف HTML.
- متستخدمش أي Tag أو Attribute مش موجود في المحاضرات.

## قواعد CSS

- كل خاصية تنتهي بـ`;`.
- كل `{` لازم تتقفل بـ`}`.
- خلي كل خاصية في سطر منفصل.
- حط تنسيق كل جزء تحت تعليق باسمه.
- استخدم بس اللي في المحاضرات: Selectors (العنصر، `#id`، `.class`، التجميع بالفاصلة، العنصر جوه عنصر)، الخطوط، الـBorder و`border-radius`، الـBox Model (`width` `height` `padding` `margin`)، الخلفيات، حالات الروابط (`:link` `:visited` `:hover` `:active`)، الـLists، والـNavigation Bar.
- متستخدمش `flex` أو `grid` أو `@media` أو `position: absolute` أو `transform` أو المتغيرات `var()` لأنها مش في المحاضرات.
- متغيرش أسماء الـClasses المشتركة بدون تنسيق مع الفريق.

## ملف الجافا سكربت

كل الجافا في ملف واحد `include/js/script.js`، ومربوط في آخر كل صفحة قبل `</body>`:

```html
<script src="../include/js/script.js"></script>
```

في `index.html` المسار من غير `../`. لازم يفضل في آخر الصفحة، عشان العناصر اللي بيكتب فيها تكون اتحملت قبله.

| الـ Function | الصفحة | بتعمل إيه | من المحاضرة |
|---|---|---|---|
| (أول الملف) | كل الصفحات | اليوم والتحية في شريط الإعلان | `Date` و`switch` و`if` |
| `validateNewsletter()` | الرئيسية | تتأكد من البريد | Form Validation |
| `validateLogin()` | تسجيل الدخول | تتأكد من الخانات وتنقل للرئيسية | `window.location` |
| `validateRegister()` | حساب جديد | تتأكد من الخانات وتطابق كلمة المرور | Form Validation |
| `validateContact()` | اتصل بنا | تتأكد من الاسم والرسالة | Form Validation |
| `findSize()` | خواتم | تطلع المقاس من محيط الصباع | `if` و`innerHTML` |
| `showPhoto1()` و`showPhoto2()` | تفاصيل منتج | تغير الصورة الكبيرة | `onclick` و`innerHTML` |
| `calcTotal()` | الحقيبة | تحسب الإجمالي وخصم كود `FIRST10` | العمليات الحسابية و`if` |

زرار "اطبعي الطلب" بيستخدم `window.print()` على طول.

لو هتضيف فورم جديد: اديله `name`، و`onsubmit="return اسم_الفانكشن()"`.

الموقع من غير سيرفر، فالفورم بيتأكد من البيانات بس، ومش بيبعتها أو يحفظها في أي مكان. والحقيبة فيها قطعتين ثابتين كمثال.

## دليل الكلاسات الموحدة

الكلاسات دي متعرّفة في `style.css`، وأي صفحة بتربط `style.css` تقدر تستخدمها على طول من غير ما تكتب CSS جديد.
لو عايز شكل مختلف لصفحة معينة اكتبه في ملف CSS الصفحة، **متعدلش الكلاس الموحد**.

### العناوين والنصوص

| الكلاس | بيتحط على | الشكل | مثال |
|---|---|---|---|
| `eyebrow` | `p` | سطر صغير دهبي فوق العنوان | `<p class="eyebrow">مجموعة الخواتم</p>` |
| `intro` | `p` | وصف تحت عنوان القسم ومسافة تحته | `<p class="intro">اختاري القطعة...</p>` |
| `lead` | `p` | نص مقدمة أكبر شوية | `<p class="lead">ذهب بتفاصيل مميزة...</p>` |
| `note` | `p` | ملاحظة بخط صغير | `<p class="note">ليس لديكِ حساب؟</p>` |
| `price` | `strong` | السعر بالدهبي | `<strong class="price">٢٨٬٤٥٠ ج.م</strong>` |
| `tag` | `b` | علامة سودة صغيرة زي "جديد" | `<b class="tag">جديد</b>` |
| `tag-empty` | `b` مع `tag` | علامة فاضية بتحجز المكان عشان الكروت تتساوى | `<b class="tag tag-empty">&nbsp;</b>` |
| `copy` | `p` | سطر الحقوق في الفوتر | `<p class="copy">© ٢٠٢٦ أوريل</p>` |

### الأزرار واللينكات

| الكلاس | بيتحط على | الشكل | مثال |
|---|---|---|---|
| `button` | `a` | زرار أسود مدور | `<a class="button" href="rings.html">تسوقي</a>` |
| `button button-light` | `a` | زرار أبيض بحدود سودة | `<a class="button button-light" href="about.html">اعرفي المزيد</a>` |
| `button button-small` | `a` | زرار صغير (جوه الكروت) | `<a class="button button-small" href="cart.html">أضيفي للحقيبة +</a>` |
| `link-gold` | `a` | لينك دهبي عليه خط جوه الكلام | `<a class="link-gold" href="contact.html">اتصلي بنا</a>` |
| `send` | `input type="submit"` | زرار إرسال الفورم | `<input class="send" type="submit" value="إرسال" />` |

### الصور والكروت والصناديق

| الكلاس | بيتحط على | الشكل | مثال |
|---|---|---|---|
| `photo` | `img` | الصورة تاخد عرض الخانة كله بحواف مدورة | `<img class="photo" src="..." alt="..." />` |
| `card` | `td` | كارت أبيض بحدود ومدور (منتج / مجموعة) | `<td width="25%" class="card">...</td>` |
| `box` | `article` | صندوق أبيض كبير (الفورم، ملخص الطلب) | `<article class="box">...</article>` |

### الفورم

| الكلاس | بيتحط على | الشكل | مثال |
|---|---|---|---|
| `field` | `input` نص أو باسورد، `select`، `textarea` | خانة بعرض كامل وحواف مدورة | `<input class="field" type="text" name="email" value="" />` |
| `form-label` | `p` | اسم الخانة فوقها بخط عريض | `<p class="form-label">البريد الإلكتروني</p>` |

الـ`radio` والـ`checkbox` من غير كلاس.

### أجزاء الصفحة

| الكلاس | بيتحط على | الاستخدام |
|---|---|---|
| `announcement` | `p` | شريط الإعلان الأسود أول الصفحة |
| `menu` | `ul` جوه `nav` | قائمة الهيدر (اللينكات جنب بعض) |
| `current` | `a` جوه `menu` أو `side-links` | يلوّن لينك الصفحة المفتوحة: `<a class="current" href="rings.html">خواتم</a>` |
| `brand` | `a` | اسم البراند AURELLE |
| `brand-sub` | `small` | "مجوهرات راقية" تحت اسم البراند |
| `icon` | `a` فيها `img` | أيقونة في دايرة (الحساب، الحقيبة) |
| `page-banner` | `section` | عنوان أول الصفحة الداخلية (جواه `eyebrow` و`h1` و`p`) |
| `breadcrumb` | `p` | مسار الصفحة: `الرئيسية / خواتم` |
| `section` | `section` | أي قسم عادي (بيدي مسافات حواليه) |
| `side` | `td` | شريط الأقسام فوق المنتجات |
| `side-links` | `ul` جوه `aside` | لينكات الأقسام كأزرار مدورة |
| `footer-links` | `ul` جوه `footer` | لينكات الفوتر تحت بعض |
| `checks` | `ul` | قائمة مميزات بمربعات |
| `line-table` | `table` (مع `cellspacing="0"`) | جدول راسه أسود وخطوط بين الصفوف |

### كلاسات خاصة بالصفحة الرئيسية بس

`hero` و`hero-text` و`caption` و`services` و`products` و`story` و`story-text` و`newsletter`، دي متستخدمهاش في الصفحات الداخلية.

### الـ IDs المستخدمة

الـ`id` بيتستخدم للينكات اللي بتنزل لجزء في نفس الصفحة (`href="#..."`)، ولازم يكون مختلف جوه الصفحة الواحدة.

| الـ ID | مكانه | بيستخدمه |
|---|---|---|
| `top` | `header` في كل الصفحات | لينك "للأعلى" في الفوتر: `<a href="#top">للأعلى</a>` |
| `collections` | قسم المجموعات في الرئيسية | `index.html#collections` |
| `new-arrivals` | قسم أحدث التصميمات في الرئيسية | زرار "اكتشفي المجموعة" |
| `story` | قسم الحكاية في الرئيسية | `index.html#story` |
| `contact` | قسم الاشتراك في الرئيسية | `index.html#contact` |
| `today` | شريط الإعلان في كل الصفحات | أول ملف `script.js` |
| `size` | تحت حساب المقاس في `rings.html` | `findSize()` |
| `photo` | الصورة الكبيرة في `product.html` | `showPhoto1()` و`showPhoto2()` |
| `sum` `discount` `total` | ملخص الطلب في `cart.html` | `calcTotal()` |
| `sizes` | جدول المقاسات في `rings.html` | لينك "جدول المقاسات" في `product.html`: `rings.html#sizes` |

### مثال: كارت منتج كامل

```html
<td width="25%" class="card">
  <b class="tag">جديد</b>
  <a href="product.html"><img class="photo" src="../assets/images/products/king-lion/01.jpg" alt="خاتم الأسد الملكي" /></a>
  <h3><a href="product.html">خاتم الأسد الملكي</a></h3>
  <p>ذهب عيار ١٨ ومينا سوداء</p>
  <strong class="price">٦٣٬٤٠٠ ج.م</strong>
  <br />
  <a class="button button-small" href="cart.html">أضيفي للحقيبة +</a>
</td>
```

### مثال: عنوان صفحة داخلية

```html
<section class="page-banner">
  <p class="eyebrow">مجموعة الخواتم</p>
  <h1>خواتم</h1>
  <p>من التصاميم الناعمة لكل يوم لحد القطع الجريئة.</p>
  <p class="breadcrumb"><a href="../index.html">الرئيسية</a> &nbsp;/&nbsp; خواتم</p>
</section>
```

## ملف `.htaccess`

الملف مخصص لسيرفر Apache، وبيظبط الصفحة الرئيسية، الـCache، الضغط، وبعض إعدادات الحماية. الصفحة تشتغل محليًا من غيره، وGitHub Pages لا يستخدم إعداداته.

## أسماء الـCommits

استخدم اسم واضح يشرح التعديل:

```text
Add products page
Create cart layout
Fix mobile header
Update product images
```

