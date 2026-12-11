# دليل محتوى مكتبة قرمزي — Cormozi Story Library

هذه المكتبة **ثابتة بالكامل** (static): لا خادم، لا ذكاء اصطناعي، لا طلبات خارجية.
كل المحتوى يعيش في `src/data/library/`، وإضافة بوست أو مقال جديد **لا تتطلب لمس أي مكوّن**.

---

## 1. أين توجد الملفات؟

| الملف | المحتوى |
| --- | --- |
| `src/data/library/types.ts` | أنواع البيانات (Bot / Story / Post / Lesson / Comment / Article) |
| `src/data/library/bots.ts` | طاقم الشخصيات الثابت |
| `src/data/library/stories.ts` | القصص وألوانها |
| `src/data/library/posts.ts` | البوستات + دروسها + المقاطع |
| `src/data/library/articles.ts` | المقالات + التمارين |
| `src/utils/library.ts` | محرّك وسوم `{{en:...}}` + المسارات |

الصفحات:
- `/[lang]/category/langprogs/library` — **الشبكة الرئيسية** (استكشاف بستايل إنستغرام: 3 أعمدة، حافة لحافة، النقر يفتح البوست)
- `/[lang]/category/langprogs/library/feed` — الفيد العمودي الكلاسيكي (بطاقات الدرس)
- `/[lang]/category/langprogs/library/me` — **مكتبتي الشخصية**: التقدّم، الستريك، المحفوظات، والمكمّلات، وخطوتك الجاية
- `/[lang]/category/langprogs/library/explore` — تحويل (301) إلى الشبكة الرئيسية `/library` للتوافق مع الروابط القديمة
- `/[lang]/category/langprogs/library/[slug]` — البوست + ثريد الدرس
- `/[lang]/category/langprogs/library/[slug]/practice` — مقطعين إضافيين + أسئلة (Passage Lab)
- `/[lang]/category/langprogs/library/[slug]/articles` — المقالات المرتبطة
- `/[lang]/category/langprogs/library/[slug]/articles/[id]` — القارئ

شريط التنقل السفلي (3 أيقونات): **الفيد يسار · الشبكة وسط · مكتبتي يمين**. ترتيب الأيقونات ثابت بصرياً (LTR) داخل شريط RTL حتى يطابق الوصف، ويظهر على كل صفحات المكتبة.

---

## 2. إضافة قصة جديدة

في `src/data/library/stories.ts`:

```ts
export const stories: Record<string, Story> = {
  'days-gone': { /* موجودة */ },
  reacher: {
    id: 'reacher',
    title: { ar: 'Reacher', en: 'Reacher' },
    slug: 'reacher',
    accent_color: '#4f8a8b',
    cover: 'road', // forest | road | bike (احتياطي)
    kind: 'series', // game | series | movie
    emoji: '🕵️',
    coverImage: '/images/library/reacher.jpg', // صورة حقيقية داخل public
  },
};
```

ثم في البوستات استخدم `story_id: 'reacher'`.
إن وُجد `coverImage` تُعرض الصورة الحقيقية، وإلا يُرسم الغلاف الاحتياطي بـ SVG من `LibraryCover.astro`.
ضع الصور الطولية (البوسترات) في `public/images/library/` واستخدم `coverFit: 'contain'` للشعارات العريضة فقط.

---

## 3. إضافة بوت جديد

في `src/data/library/bots.ts`:

```ts
new_bot: {
  id: 'new_bot',
  handle: 'new.bot',
  name: 'NewBot',
  emoji: '🦊',
  color: '#b06a2c',
  personality: 'وصف الشخصية لضمان اتساق الحوار',
},
```

ثم استخدم `bot_id: 'new_bot'` داخل أي تعليق.

---

## 4. إضافة بوست

في `src/data/library/posts.ts` أضف عنصراً إلى المصفوفة:

```ts
{
  id: 'post-my-new-post',          // فريد
  slug: 'my-new-post',             // يظهر في الرابط
  story_id: 'days-gone',
  level: 'A2',                     // A1 | A2 | B1 | B2
  title: 'My New Post',
  caption_ar: 'كابشن عربي فيه {{en:English|المعنى|Example sentence.}}',
  caption_en: 'One short English line.',
  cover: 'road',                   // forest | road | bike (احتياطي)
  coverImage: '/images/library/days-gone/cover-2.jpg', // صورة حقيقية اختيارية
  coverFit: 'cover',               // cover للطولية | contain للشعارات
  hashtags: ['A2', 'PastSimple', 'DaysGone'],
  likes: 1200,
  finished: 300,
  article_ids: ['my-article-id'],
  comments: [],                    // غير مستخدمة في الواجهة الجديدة — اتركها فارغة
  lesson: { /* انظر القسم التالي */ },
}
```

> **مهم:** `articles.ts` يربط المقال بالبوست عبر `post_id`، ويجب أن يساوي **`post.id` بالكامل**
> (مثال: `post_id: 'post-my-new-post'`). لو اختلف الحرف الأول لن تظهر المقالات.

---

## 5. إضافة درس (الثريد التعليمي)

كل بوست يحتاج كائن `lesson` كاملاً. هو مصدر:
كابشن «هتتعلم»، مقطع القراءة، ثريد البوتات، التحدي، وصفحة Passage Lab.

```ts
lesson: {
  focus: 'Past Simple',            // اسم القاعدة في الواجهة
  minutes: 5,                      // المدة التقريبية
  goals: [                         // 3 نقاط قصيرة
    'تحكي عن حدث انتهى',
    'تستخدم did not للنفي',
    'تحفظ 3 أفعال شاذة',
  ],
  passageTitle: 'Yesterday on the Road',
  passage: 'Yesterday, Deacon rode north. He stopped at an old gas station.',
  passageAr: 'أمس، ديكن ركب شمال. وقف عند محطة بنزين قديمة.',
  vocab: [
    { en: 'fuel', ar: 'وقود', example: 'He looked for fuel.' },
    { en: 'dust', ar: 'تراب', example: 'He found only dust.' },
    { en: 'give up', ar: 'يستسلم', example: 'He did not give up.' },
  ],
  rule: 'Regular verbs: + ed · Negative: did not + base verb',
  examples: ['He stopped.', 'He did not give up.'],
  trap: 'بعد did not نستخدم الفعل الأساسي: did not give.',
  quiz: {
    question: 'He ___ back on his bike.',
    options: ['got', 'get', 'gotten'],
    correct: 0,
    note: 'got هي الماضي الشاذ لـ get.',
  },
  practice: [                       // مقطعين إضافيين لصفحة Passage Lab
    {
      title: 'Practice 1 · Yesterday',
      text: 'Yesterday, I walked to school. I did not take the bus.',
      questions: [
        {
          question: 'I ___ to school.',
          options: ['walked', 'walk', 'walking'],
          correct: 0,
          note: 'walk + ed = walked.',
        },
      ],
    },
  ],
},
```

- الثريد يعرض: مهمة القراءة ← القاعدة ← الكلمات ← تحدي ← سؤال طالب ← دورك.
- كل عنصر في `practice` يظهر كبطاقة مستقلة في صفحة `/practice` مع تصحيح فوري.
- الإجابات تُحفظ محليًا في `cormozi:lib:challenges` و`cormozi:lib:practiceQuiz`.

---

## 6. صيغة إبراز الإنجليزية `{{en:...}}`

```
{{en:الكلمة الإنجليزية|المعنى بالعربي|مثال بالإنجليزية}}
```

أمثلة:

```
{{en:went|ذهب|Yesterday I went to the shop.}}
{{en:I am|أنا|I am Deacon.}}
{{en:outbreak|تفشٍّ|The outbreak changed everything.}}
```

تُرسم كزر مبرز (`lib-en`)، وعند النقر تظهر بطاقة سفلية فيها:
الكلمة + المعنى + مثال + زر نطق (Speech Synthesis إن توفّر).

يمكن أيضاً استخدام `**نص**` للغامق العادي.
النص العربي يُعزل تلقائياً عن الكلمات اللاتينية عبر `<bdi>` حتى لا يختل الترتيب.

---

## 7. إضافة مقال

في `src/data/library/articles.ts`:

```ts
{
  id: 'my-article-id',
  post_id: 'post-my-new-post',     // نفس post.id
  title: 'My Article Title',
  level: 'A2',
  read_minutes: 4,
  hashtags: ['A2', 'PastSimple'],
  body: [
    { type: 'p', text: 'فقرة فيها {{en:went|ذهب|We went north.}}' },
    { type: 'h2', text: 'عنوان فرعي' },
    { type: 'quote', text: 'اقتباس قصير داخل القصة.' },
  ],
  takeaway: [
    'نقطة أولى للخلاصة.',
    'نقطة ثانية مع {{en:example|مثال|An example.}}',
  ],
  quiz: [
    {
      question: 'Choose the correct sentence:',
      options: ['A', 'B', 'C'],
      correct: 1,
      note: 'شرح قصير يظهر بعد الإجابة.',
    },
  ],
}
```

- أول فقرة تحصل تلقائياً على حرف استهلالي كبير (drop cap).
- بعد النص يظهر صندوق «خدها معك» ثم اختبار من 3 أسئلة.
- إعدادات القارئ (الخط/الخلفية/التباعد) تُحفظ في `localStorage`.

---

## 8. التخزين المحلي (localStorage)

| المفتاح | الوظيفة |
| --- | --- |
| `cormozi:lib:likes` | إعجابات البوستات |
| `cormozi:lib:commentLikes` | إعجابات التعليقات |
| `cormozi:lib:completed` | البوستات المكتملة |
| `cormozi:lib:savedPosts` | البوستات المحفوظة (زر الحفظ) |
| `cormozi:lib:savedArticles` | المقالات المحفوظة |
| `cormozi:lib:activity` | أيام النشاط (لحساب الستريك، آخر 180 يوم) |
| `cormozi:lib:challenges` | إجابات تحديات Boss_K |
| `cormozi:lib:articleQuiz` | إجابات اختبارات المقالات |
| `cormozi:lib:practiceQuiz` | إجابات صفحة Passage Lab |
| `cormozi:lib:reader` | حجم الخط + الخلفية + تباعد الأسطر |

كل منطق القراءة/الكتابة موحّد في `src/utils/library-store.ts` (حفظ، ستريك، عدّ، بدء الدرس). أي صفحة جديدة تريد التقدّم أو الحفظ تستورد منه بدل تكرار المفاتيح.

---

## 9. قائمة تحقق سريعة قبل النشر

- [ ] `slug` و`id` فريدان.
- [ ] `post_id` في المقال يساوي `post.id` حرفياً.
- [ ] كل `article_ids` في البوست لها مقال موجود.
- [ ] كل `lesson.practice` فيها أسئلة بإجابة صحيحة واحدة على الأقل.
- [ ] كل `bot_id` موجود في `bots.ts`.
- [ ] جرّب `npm run build` — يجب أن ينجح بلا أخطاء.
- [ ] اختبر على عرض 360px / 390px / 430px (الشبكة، الفيد، مكتبتي، البوست، الثريد، Passage Lab).
