import type { Article } from './types';

// ============================================================
//  المقالات — المحتوى التعليمي الحقيقي داخل القصة.
//  كل مقال مرتبط ببوست عبر post_id. أضف مقالاً جديداً هنا فقط.
// ============================================================
export const articles: Article[] = [
  // ---------------------------- Post 1 (A1) ----------------------------
  {
    id: 'deacon-introduces-himself',
    post_id: 'post-who-is-deacon',
    title: 'Deacon Introduces Himself',
    level: 'A1',
    read_minutes: 3,
    hashtags: ['A1', 'ToBe', 'Introductions'],
    body: [
      {
        type: 'p',
        text: 'المطر ينزل على طريق ترابي طويل. رجل يتوقف بدراجته، ينزل الغطاء عن وجهه، ويقول لجدار قديم كأنه يتكلم مع نفسه: {{en:I am Deacon.|أنا ديكن.|I am Deacon.}} هذه أول جملة يتعلمها كل مبتدئ، وأول جملة يقولها بطلنا.',
      },
      {
        type: 'p',
        text: 'في الإنجليزية، لما تعرّف عن نفسك تستخدم الفعل **to be**. هو فعل صغير لكنه يفعل كل شيء: يخبر الناس من أنت، وكيف حالك، وأين أنت. والسر أن شكله يتغير حسب الشخص.',
      },
      {
        type: 'h2',
        text: 'الثلاثة التي تكفيك',
      },
      {
        type: 'p',
        text: 'مع **I** نقول {{en:I am|أنا|I am Deacon.}} ومع **He / She / It** نقول {{en:He is|هو|He is a biker.}} ومع **We / You / They** نقول {{en:They are|هم|They are survivors.}} لاحظ أن العربي يختصر أحياناً، لكن الإنجليزي لا ينسى الفعل أبداً.',
      },
      {
        type: 'quote',
        text: 'Deacon: "I am tired, but I am not lost." — أنا متعب، لكنني لست تائهاً.',
      },
      {
        type: 'p',
        text: 'لاحظ كلمة {{en:not|ليس|I am not lost.}}. لو أردت النفي، ضع not بعد الفعل مباشرة: {{en:I am not afraid.|أنا لست خائفاً.|I am not afraid.}} ولو أردت السؤال، اقلب الترتيب: {{en:Are you Deacon?|هل أنت ديكن؟|Are you Deacon?}}',
      },
      {
        type: 'h2',
        text: 'جرّب أنت',
      },
      {
        type: 'p',
        text: 'الآن تخيّل أنك واقف مع ديكن على الطريق. عرّف عن نفسك: اسمك، وماذا تكون، وحالتك الآن. ثلاث جمل فقط تكفي: {{en:My name is Ali.|اسمي علي.|My name is Ali.}} {{en:I am a student.|أنا طالب.|I am a student.}} {{en:I am ready.|أنا مستعد.|I am ready.}}',
      },
      {
        type: 'p',
        text: 'ديكن لا يعرف إن كان سيرى الغد، لكنه يعرف من هو. وهذا أول درس في اللغة وفي الحياة: قبل أن تشرح للعالم، ابدأ بجملة واحدة واضحة عن نفسك.',
      },
    ],
    takeaway: [
      'I am — He/She/It is — We/You/They are.',
      'النفي: أضف not بعد الفعل (I am not lost).',
      'السؤال: اقلب الترتيب (Are you Deacon?).',
      'ابدأ تعريفك بـ My name is… ثم I am…',
    ],
    quiz: [
      {
        question: 'Choose the correct sentence:',
        options: ['He am a biker.', 'He is a biker.', 'He are a biker.'],
        correct: 1,
        note: 'He تأخذ is دائماً.',
      },
      {
        question: 'They ___ survivors.',
        options: ['is', 'am', 'are'],
        correct: 2,
        note: 'They تأخذ are.',
      },
      {
        question: 'How do you make a negative sentence with "I am"?',
        options: ['I not am ready.', 'I am not ready.', 'I am no ready.'],
        correct: 1,
        note: 'not تأتي بعد am مباشرة.',
      },
    ],
  },
  {
    id: 'the-bike-is-family',
    post_id: 'post-who-is-deacon',
    title: 'The Bike Is Family',
    level: 'A1',
    read_minutes: 3,
    hashtags: ['A1', 'ToBe', 'Possessives', 'Vocabulary'],
    body: [
      {
        type: 'p',
        text: 'في عالم ديكن، الدراجة ليست شيئاً يمتلكه. الدراجة هي البيت، والطريق، والصديق الذي لا يخون. لذلك أول ما يتعلمه المبتدئ بعد التعريف بالنفس هو أن يقول: هذا لي، وهذا لك.',
      },
      {
        type: 'h2',
        text: 'كلمة صغيرة تملك كل شيء',
      },
      {
        type: 'p',
        text: 'في الإنجليزية نستخدم **my / your / his / her** قبل الاسم. تقول {{en:my bike|دراجتي|My bike is old.}} و{{en:his friend|صديقه|His friend is Boozer.}} و{{en:her name|اسمها|Her name is Sarah.}} لاحظ أنها تأتي قبل الكلمة مباشرة، بلا حرف جر.',
      },
      {
        type: 'p',
        text: 'الفرق بين **his** و**her** بسيط: his للمذكر وher للمؤنث. أما **their** فللجمع: {{en:their plan|خطتهم|Their plan is simple.}}',
      },
      {
        type: 'h2',
        text: 'صف الشيء',
      },
      {
        type: 'p',
        text: 'بعد أن تملك الشيء، صفه. قل {{en:The bike is fast.|الدراجة سريعة.|The bike is fast.}} و{{en:The road is dangerous.|الطريق خطير.|The road is dangerous.}} و{{en:The night is cold.|الليل بارد.|The night is cold.}} الصفة تأتي بعد is مباشرة في هذا النمط.',
      },
      {
        type: 'quote',
        text: 'Deacon: "My bike is not just a bike. It is my way out."',
      },
      {
        type: 'p',
        text: 'انتبه إلى الفرق: لو قلت {{en:He is fast|هو سريع|He is fast.}} فأنت تصف الشخص. ولو قلت {{en:His bike is fast|دراجته سريعة|His bike is fast.}} فأنت تصف الدراجة. إضافة حرف واحد تغيّر المعنى كله.',
      },
      {
        type: 'h2',
        text: 'الجملة التي تنقذك',
      },
      {
        type: 'p',
        text: 'في القصص، مهارة وصف الأشياء أهم من حفظ مئة كلمة. لو عرفت أن تقول: {{en:This is my bike. It is old, but it is strong.|هذه دراجتي. إنها قديمة، لكنها قوية.|This is my bike. It is old, but it is strong.}} فأنت قادر على تقديم أي شيء من حولك.',
      },
      {
        type: 'p',
        text: 'في نهاية الطريق، يمسح ديكن الغبار عن المقود وينظر إلى الدراجة. لا يقول شيئاً. لكن لو تكلم، لقال: "You are not a thing. You are family."',
      },
    ],
    takeaway: [
      'my / your / his / her / their تأتي قبل الاسم مباشرة.',
      'his للمذكر، her للمؤنث، their للجمع.',
      'الصفة بعد is: The bike is fast.',
      'استخدم This is… ثم It is… لوصف أي شيء.',
    ],
    quiz: [
      {
        question: 'Sarah is his wife. ___ name is Sarah.',
        options: ['His', 'Her', 'Their'],
        correct: 1,
        note: 'Sarah مؤنث، فنستخدم Her.',
      },
      {
        question: 'Choose the correct sentence:',
        options: ['My bike fast is.', 'My bike is fast.', 'My is bike fast.'],
        correct: 1,
        note: 'الترتيب: اسم + is + صفة.',
      },
      {
        question: 'The survivors have a plan. ___ plan is simple.',
        options: ['His', 'Her', 'Their'],
        correct: 2,
        note: 'الجمع survivors يأخذ Their.',
      },
    ],
  },

  // ---------------------------- Post 2 (A2) ----------------------------
  {
    id: 'the-road-behind-us-article',
    post_id: 'post-the-road-behind-us',
    title: 'The Road Behind Us',
    level: 'A2',
    read_minutes: 4,
    hashtags: ['A2', 'PastSimple', 'StoryVocabulary'],
    body: [
      {
        type: 'p',
        text: 'قبل أن يصبح الطريق خطراً، كان مجرد طريق. كان ديكن يقود دراجته تحت شمس برتقالية، وبوزر بجانبه، والغبار يرقص خلفهما. لم يكونا يعرفان أن هذا المشهد سيصبح ذكرى.',
      },
      {
        type: 'h2',
        text: 'لماذا نعود للماضي؟',
      },
      {
        type: 'p',
        text: 'القصص تعيش في الماضي أكثر مما نتصور. عندما تحكي ما حدث، تحتاج **Past Simple**. القاعدة بسيطة: الفعل المنتظم يأخذ **-ed**: {{en:walked|مشى|We walked for hours.}} و{{en:looked|نظر|He looked at the sky.}} و{{en:stopped|توقف|They stopped near the river.}}',
      },
      {
        type: 'p',
        text: 'لكن الأفعال الشائعة كثيراً ما تكون غير منتظمة. وهي التي تحتاج حفظاً: {{en:go → went|ذهب|We went north.}} و{{en:see → saw|رأى|I saw a light.}} و{{en:lose → lost|فقد|They lost the map.}} و{{en:have → had|كان لديه|We had no choice.}}',
      },
      {
        type: 'quote',
        text: 'Deacon: "We had a plan. Then we lost the road, and the road found us."',
      },
      {
        type: 'h2',
        text: 'علامات الزمن',
      },
      {
        type: 'p',
        text: 'كيف تعرف أن الجملة في الماضي؟ ابحث عن كلمات مثل {{en:yesterday|أمس|Yesterday was quiet.}} و{{en:last night|الليلة الماضية|Last night was cold.}} و{{en:two days ago|قبل يومين|We left two days ago.}} و{{en:before the outbreak|قبل التفشي|Before the outbreak, he was an outlaw.}}',
      },
      {
        type: 'p',
        text: 'انتبه: الفعل المساعد **did** يسحب الزمن إلى الماضي، لذلك يعود الفعل الأصلي إلى شكله الأساسي في السؤال والنفي: {{en:Did you see it?|هل رأيته؟|Did you see it?}} و{{en:I did not go.|لم أذهب.|I did not go.}} لا تقل Did you saw.',
      },
      {
        type: 'h2',
        text: 'احكِ أنت',
      },
      {
        type: 'p',
        text: 'حاول أن تحكي آخر يوم لك بالعربية أولاً، ثم بالإنجليزية. ابدأ بجملة واحدة: {{en:Yesterday, I woke up late.|أمس استيقظت متأخراً.|Yesterday, I woke up late.}} ثم أضف حدثاً: {{en:I went to work and saw a friend.|ذهبت للعمل ورأيت صديقاً.|I went to work and saw a friend.}} ثم أضف شعوراً: {{en:I felt tired, but happy.|شعرت بالتعب، لكنني سعيد.|I felt tired, but happy.}}',
      },
      {
        type: 'p',
        text: 'ديكن لا يستطيع تغيير ما حدث، لكنه يستطيع أن يرويه. وفي اللغة، أن تروي قصة هو أول خطوة نحو أن تفهم نفسك.',
      },
    ],
    takeaway: [
      'الأفعال المنتظمة: أضف -ed (walk → walked).',
      'أفعال شائعة غير منتظمة: go/went، see/saw، lose/lost، have/had.',
      'كلمات الماضي: yesterday، last night، ago، before.',
      'بعد did يعود الفعل للأصل: Did you see? / I did not go.',
    ],
    quiz: [
      {
        question: 'Yesterday, I ___ to the river.',
        options: ['go', 'went', 'gone'],
        correct: 1,
        note: 'مع yesterday نستخدم went.',
      },
      {
        question: 'They ___ the map two days ago.',
        options: ['lose', 'lost', 'losing'],
        correct: 1,
        note: 'ago + ماضي، وlose تصبح lost.',
      },
      {
        question: 'Choose the correct question:',
        options: ['Did you saw it?', 'Did you see it?', 'Did you seen it?'],
        correct: 1,
        note: 'بعد did نستخدم الفعل الأساسي see.',
      },
    ],
  },
  {
    id: 'what-we-lost',
    post_id: 'post-the-road-behind-us',
    title: 'What We Lost',
    level: 'A2',
    read_minutes: 4,
    hashtags: ['A2', 'PastSimple', 'Vocabulary', 'Story'],
    body: [
      {
        type: 'p',
        text: 'كل شيء في عالم ديكن فقد شيئاً: المدينة فقدت أنوارها، الطريق فقد اسمه، والناس فقدوا بعضهم. لكن اللغة تمنحك طريقة لتقول ما فقدته بدقة، بدل أن تكتفي بكلمة sad.',
      },
      {
        type: 'h2',
        text: 'الفعل الذي يتكرر',
      },
      {
        type: 'p',
        text: 'فعل **lose** من أكثر الأفعال حضوراً في القصص. ماضيه **lost**: {{en:We lost the signal.|فقدنا الإشارة.|We lost the signal.}} و{{en:She lost her way.|ضاعت طريقها.|She lost her way.}} و{{en:They lost hope.|فقدوا الأمل.|They lost hope.}} لاحظ أننا لا نضيف -ed لأن الفعل غير منتظم.',
      },
      {
        type: 'p',
        text: 'وهناك أفعال أخرى تظهر معه: {{en:found|وجد|We found a safe place.}} و{{en:left|ترك|They left the camp.}} و{{en:broke|كسر|The storm broke the bridge.}} و{{en:kept|أبقى|He kept the photo.}}',
      },
      {
        type: 'h2',
        text: 'قارن بين الحالتين',
      },
      {
        type: 'p',
        text: 'لتصف تغيراً، استخدم **before** و**after**. قبل: {{en:Before the outbreak, the town was quiet.|قبل التفشي، كانت البلدة هادئة.|Before the outbreak, the town was quiet.}} بعد: {{en:After the outbreak, the town was empty.|بعد التفشي، كانت البلدة فارغة.|After the outbreak, the town was empty.}} اللافت أن الفعل was بقي في الماضي، لأنك تحكي عن زمن انتهى.',
      },
      {
        type: 'quote',
        text: 'Boozer: "We did not lose everything. We still had each other."',
      },
      {
        type: 'p',
        text: 'هذه الجملة تعلمك شيئاً مهماً: النفي في الماضي يتم بـ **did not + الفعل الأساسي**: {{en:We did not lose everything.|لم نفقد كل شيء.|We did not lose everything.}} الفعل lose بقي كما هو، لأن did حملت عبء الماضي.',
      },
      {
        type: 'h2',
        text: 'اكتب ما فقدته',
      },
      {
        type: 'p',
        text: 'خذ ورقة واكتب ثلاثة أشياء فقدتها في يوم عادي: مفتاح، وقت، فرصة. ثم اكتبها بالإنجليزية في الماضي. مثال: {{en:I lost my keys yesterday.|فقدت مفاتيحي أمس.|I lost my keys yesterday.}} {{en:I forgot an important meeting.|نسيت اجتماعاً مهماً.|I forgot an important meeting.}} {{en:I missed the last bus.|فوّت آخر حافلة.|I missed the last bus.}}',
      },
      {
        type: 'p',
        text: 'في نهاية المشهد، يفتح ديكن صندوقاً صغيراً على دراجته. فيه صورة قديمة. لا يقول كلمة، لكن عينيه تقولان: بعض الأشياء لا نستعيدها، لكننا نتعلم أن نحكيها.',
      },
    ],
    takeaway: [
      'lose → lost، find → found، leave → left، keep → kept.',
      'before / after يساعدان على ترتيب الأحداث.',
      'النفي: did not + الفعل الأساسي.',
      'اكتب ثلاثة أشياء فقدتها بصيغة الماضي.',
    ],
    quiz: [
      {
        question: 'She ___ her way in the forest.',
        options: ['lose', 'lost', 'losed'],
        correct: 1,
        note: 'lose غير منتظم: lost.',
      },
      {
        question: 'We ___ not lose everything.',
        options: ['do', 'did', 'was'],
        correct: 1,
        note: 'النفي في الماضي: did not.',
      },
      {
        question: 'Before the outbreak, the town ___ quiet.',
        options: ['is', 'was', 'were'],
        correct: 1,
        note: 'town مفرد، فالماضي was.',
      },
    ],
  },

  // ---------------------------- Post 3 (B1) ----------------------------
  {
    id: 'if-the-world-ends-tomorrow-article',
    post_id: 'post-if-the-world-ends-tomorrow',
    title: 'If the World Ends Tomorrow',
    level: 'B1',
    read_minutes: 5,
    hashtags: ['B1', 'Conditionals', 'FirstConditional'],
    body: [
      {
        type: 'p',
        text: 'يجلس ديكن على صخرة، ينظر إلى الأفق، ويسأل بوزر سؤالاً لا ينتظر جواباً: "لو انتهى العالم غداً، ماذا ستفعل؟" بوزر يضحك ويقول: "أنت دائماً تخطط للنهاية." لكن السؤال نفسه هو بوابة درس اليوم.',
      },
      {
        type: 'h2',
        text: 'الشرط الأول: واقع محتمل',
      },
      {
        type: 'p',
        text: 'الشرط الأول يستخدم للحالات التي يمكن أن تحدث فعلاً في المستقبل. شكله: {{en:If + present simple, will + verb|إذا + مضارع بسيط، سوف + فعل|If it rains, we will stay inside.}} لاحظ أن الجزء الأول في المضارع، والجزء الثاني في المستقبل.',
      },
      {
        type: 'p',
        text: 'أمثلة من عالم ديكن: {{en:If the road is clear, we will ride north.|لو كان الطريق سالكاً، سنقود شمالاً.|If the road is clear, we will ride north.}} و{{en:If we find fuel, the bike will run.|لو وجدنا وقوداً، ستعمل الدراجة.|If we find fuel, the bike will run.}}',
      },
      {
        type: 'h2',
        text: 'الترتيب مرن',
      },
      {
        type: 'p',
        text: 'يمكنك أن تبدأ بالشرط أو بالنتيجة. لو بدأت بالشرط، ضع فاصلة: {{en:If we hurry, we will reach the camp before dark.|لو أسرعنا، سنصل للمخيم قبل الظلام.|If we hurry, we will reach the camp before dark.}} ولو بدأت بالنتيجة، لا تحتاج فاصلة: {{en:We will reach the camp before dark if we hurry.|سنصل للمخيم قبل الظلام لو أسرعنا.|We will reach the camp before dark if we hurry.}}',
      },
      {
        type: 'quote',
        text: 'Deacon: "If the world ends tomorrow, I will still ride today."',
      },
      {
        type: 'h2',
        text: 'أخطاء شائعة',
      },
      {
        type: 'p',
        text: 'لا تقل {{en:If it will rain|إذا ستمطر|If it rains}}، لأن after if لا نستخدم will عادة. ولا تنسَ **s** مع he/she/it في المضارع: {{en:If she comes|لو جاءت|If she comes, we will leave.}} وليس If she come.',
      },
      {
        type: 'p',
        text: 'ويمكنك استخدام **unless** بمعنى if not: {{en:Unless we move, they will find us.|إلا إذا تحركنا، سيجدوننا.|Unless we move, they will find us.}} لاحظ أنها تحمل النفي داخلها، فلا نضيف not بعدها.',
      },
      {
        type: 'h2',
        text: 'تحدي صغير',
      },
      {
        type: 'p',
        text: 'اكتب ثلاث جمل عن غدك: ماذا ستفعل لو استيقظت مبكراً؟ لو أغلقت الهاتف؟ لو ساعدت شخصاً؟ ابدأ كل جملة بـ If، وضع will في النتيجة. هذا التمرين يبني عادة التفكير بالاحتمالات، وهي مهارة لغوية وحياتية معاً.',
      },
    ],
    takeaway: [
      'الشرط الأول: If + present simple, will + verb.',
      'لا تستخدم will بعد if.',
      'لا تنسَ s مع he/she/it في المضارع.',
      'unless = if not، ولا تحتاج not بعدها.',
    ],
    quiz: [
      {
        question: 'If the road ___ clear, we will ride north.',
        options: ['is', 'will be', 'was'],
        correct: 0,
        note: 'بعد if نستخدم المضارع البسيط is.',
      },
      {
        question: 'Choose the correct sentence:',
        options: ['If she come, we will leave.', 'If she comes, we will leave.', 'If she will come, we will leave.'],
        correct: 1,
        note: 'she تأخذ comes، ولا will بعد if.',
      },
      {
        question: '___ we move, they will find us.',
        options: ['Unless', 'If not', 'Without'],
        correct: 0,
        note: 'Unless = if not، وتحمل النفي داخلها.',
      },
    ],
  },
  {
    id: 'if-i-could-turn-back',
    post_id: 'post-if-the-world-ends-tomorrow',
    title: 'If I Could Turn Back',
    level: 'B1',
    read_minutes: 5,
    hashtags: ['B1', 'Conditionals', 'SecondConditional'],
    body: [
      {
        type: 'p',
        text: 'هناك سؤال أخطر من نهاية العالم: ماذا لو كان بإمكانك أن تعود؟ ديكن لا يسأل عن المستقبل هذه المرة، بل عن الماضي الذي لا يعود. وهنا يدخل الشرط الثاني.',
      },
      {
        type: 'h2',
        text: 'الشرط الثاني: خيال أو شيء غير محتمل',
      },
      {
        type: 'p',
        text: 'الشرط الثاني يستخدم لموقف غير واقعي في الحاضر أو المستقبل. شكله: {{en:If + past simple, would + verb|لو + ماضٍ بسيط، لـ + فعل|If I had a bike, I would ride to Oregon.}} انتبه: الفعل في الجزء الأول ماضٍ، لكن المعنى حاضر. هذه هي النقطة التي تربك الجميع.',
      },
      {
        type: 'p',
        text: 'أمثلة: {{en:If I knew the way, I would go alone.|لو كنت أعرف الطريق، لكنت ذهبت وحدي.|If I knew the way, I would go alone.}} و{{en:If we had more fuel, we would reach the coast.|لو كان لدينا وقود أكثر، لبلغنا الساحل.|If we had more fuel, we would reach the coast.}}',
      },
      {
        type: 'h2',
        text: 'would لا تدخل بعد if',
      },
      {
        type: 'p',
        text: 'الخطأ الشائع: If I would have a bike. الصحيح: {{en:If I had a bike|لو كان عندي دراجة|If I had a bike}}. قاعدة سهلة: would تبقى في النتيجة، لا في الشرط. وتذكر أن الحقيقة المضادة تكون في النفي: {{en:If I were not tired, I would keep riding.|لو لم أكن متعباً، لواصلت القيادة.|If I were not tired, I would keep riding.}}',
      },
      {
        type: 'p',
        text: 'مع فعل be، اللغة الرسمية تفضّل **were** مع كل الضمائر: {{en:If I were you|لو كنت مكانك|If I were you, I would stay.}} أما في الكلام اليومي فـ was مقبولة مع I/he/she.',
      },
      {
        type: 'quote',
        text: 'Deacon: "If I could turn back, I would not change the road. I would change the goodbye."',
      },
      {
        type: 'h2',
        text: 'الشرط الأول أم الثاني؟',
      },
      {
        type: 'p',
        text: 'اسأل نفسك: هل الموقف ممكن؟ لو نعم، استخدم الأول: {{en:If it rains, I will stay.|لو أمطرت، سأبقى.|If it rains, I will stay.}} لو لا، أو صعب جداً، استخدم الثاني: {{en:If it rained, I would stay.|لو أمطرت (الآن)، لبَقيت.|If it rained, I would stay.}} الفرق ليس في الزمن، بل في احتمال الحدوث.',
      },
      {
        type: 'h2',
        text: 'اكتب خيالك',
      },
      {
        type: 'p',
        text: 'اكتب جملتين: واحدة عن شيء تتمنى تغييره في الماضي القريب، وواحدة عن شيء تتمنى فعله الآن لو استطعت. مثال: {{en:If I had more time, I would learn to ride.|لو كان لدي وقت أكثر، لتعلمت القيادة.|If I had more time, I would learn to ride.}} ثم اقرأها بصوت عالٍ. الخيال بالإنجليزية يصبح أسهل عندما تربطه بشيء تحبه.',
      },
    ],
    takeaway: [
      'الشرط الثاني: If + past simple, would + verb.',
      'would لا تأتي بعد if.',
      'مع be يُفضّل were (If I were you).',
      'اسأل: هل الموقف ممكن؟ ممكن = شرط أول، غير ممكن = شرط ثانٍ.',
    ],
    quiz: [
      {
        question: 'If I ___ a bike, I would ride to Oregon.',
        options: ['have', 'had', 'will have'],
        correct: 1,
        note: 'الشرط الثاني يستخدم past simple: had.',
      },
      {
        question: 'Choose the correct sentence:',
        options: ['If I would be you, I would stay.', 'If I were you, I would stay.', 'If I am you, I would stay.'],
        correct: 1,
        note: 'were + would، وwould لا تأتي بعد if.',
      },
      {
        question: 'Which is a second conditional?',
        options: ['If it rains, I will stay.', 'If it rained, I would stay.', 'If it rain, I stay.'],
        correct: 1,
        note: 'rained + would stay = شرط ثانٍ.',
      },
    ],
  },
];

export function getArticle(id: string): Article | undefined {
  return articles.find((a) => a.id === id);
}

export function articlesForPost(postId: string): Article[] {
  return articles.filter((a) => a.post_id === postId);
}
