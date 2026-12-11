import type { Post } from './types';

// ============================================================
//  بوستات الفيد — كل بوست = مقطع + درس + ثريد تعليمي.
//  أضف بوستاً جديداً هنا فقط، ثم أضف story في stories.ts.
//  استخدم {{en:الكلمة|المعنى|المثال}} داخل النصوص.
// ============================================================
export const posts: Post[] = [
  // ---------------------------- Days Gone · A1 ----------------------------
  {
    id: 'post-who-is-deacon',
    slug: 'who-is-deacon',
    story_id: 'days-gone',
    level: 'A1',
    title: 'Who is Deacon?',
    caption_ar:
      'أول بوست في الفيد: مين ديكن؟ من خلال مقطع قصير من عالم Days Gone هتتعلم {{en:to be|فعل الكينونة|I am Deacon.}} — أول خطوة عشان تعرّف عن نفسك بالإنجليزي.',
    caption_en: 'Meet Deacon and learn the verb to be in the simplest way.',
    cover: 'bike',
    coverImage: '/images/library/days-gone/cover-1.jpg',
    hashtags: ['A1', 'ToBe', 'Introductions', 'DaysGone'],
    likes: 1284,
    finished: 312,
    article_ids: ['deacon-introduces-himself', 'the-bike-is-family'],
    comments: [],
    lesson: {
      focus: 'Verb to be',
      minutes: 4,
      goals: ['تعريف نفسك بـ I am', 'الفرق بين is و are', 'النفي والسؤال ببساطة'],
      passageTitle: 'The Man on the Road',
      passage: `Deacon is a survivor. He is not a hero, and he is not a soldier. He is a biker. The world is broken, but he is still here. "I am tired," he says. "But I am not lost."`,
      passageAr: 'ديكن ناجٍ، مش بطل ولا جندي. العالم مكسور، لكنه لسه هنا. هو متعب، لكنه مش تايه.',
      vocab: [
        { en: 'survivor', ar: 'ناجٍ', example: 'Deacon is a survivor.' },
        { en: 'broken', ar: 'مكسور', example: 'The world is broken.' },
        { en: 'lost', ar: 'تايه', example: 'I am not lost.' },
      ],
      rule: 'I am · He / She / It is · We / You / They are',
      examples: ['I am tired.', 'He is a biker.', 'They are survivors.'],
      trap: 'لا تسقط الفعل: نقول He is a biker، وليس He a biker.',
      quiz: {
        question: 'The world ___ broken.',
        options: ['am', 'is', 'are'],
        correct: 1,
        note: 'The world مفرد ⇒ is.',
      },
      practice: [
        {
          title: 'Practice 1 · I am',
          text: `My name is Sara. I am a student. I am not a soldier. I am ready.`,
          questions: [
            { question: 'Sara ___ a student.', options: ['am', 'is', 'are'], correct: 1, note: 'Sara = she ⇒ is.' },
            { question: 'Sara ___ ready.', options: ['am', 'is', 'are'], correct: 1, note: 'هي مفرد ⇒ is.' },
          ],
        },
        {
          title: 'Practice 2 · We are',
          text: `We are survivors. We are not alone. We are ready to move.`,
          questions: [
            { question: 'We ___ survivors.', options: ['am', 'is', 'are'], correct: 2, note: 'We ⇒ are.' },
            { question: 'We ___ alone.', options: ['are not', 'is not', 'am not'], correct: 0, note: 'النفي: are + not.' },
          ],
        },
      ],
    },
  },

  // ---------------------------- Days Gone · A2 ----------------------------
  {
    id: 'post-the-road-behind-us',
    slug: 'the-road-behind-us',
    story_id: 'days-gone',
    level: 'A2',
    title: 'The Road Behind Us',
    caption_ar:
      'طريق ديكن الطويل يعلّمك Past Simple: إزاي تحكي عن أمس، وتقول اللي حصل واللي ما حصلش. مقطع قصير + قاعدة واضحة + تدريب.',
    caption_en: 'A road, a bike, and the past simple tense.',
    cover: 'road',
    coverImage: '/images/library/days-gone/cover-2.jpg',
    hashtags: ['A2', 'PastSimple', 'StoryVocabulary', 'DaysGone'],
    likes: 2117,
    finished: 487,
    article_ids: ['the-road-behind-us-article', 'what-we-lost'],
    comments: [],
    lesson: {
      focus: 'Past Simple',
      minutes: 5,
      goals: ['تحكي عن حدث انتهى', 'تستخدم did not للنفي', 'تحفظ 3 أفعال شاذة'],
      passageTitle: 'Yesterday on the Road',
      passage: `Yesterday, Deacon rode north. He stopped at an old gas station. He looked for fuel, but he found only dust. He did not give up. He got back on his bike and kept moving.`,
      passageAr: 'أمس، ديكن ركب شمال. وقف عند محطة بنزين قديمة. دوّر على وقود، لكنه لقى تراب بس. ما استسلمش. رجع على دراجته وكمّل.',
      vocab: [
        { en: 'fuel', ar: 'وقود', example: 'He looked for fuel.' },
        { en: 'dust', ar: 'تراب', example: 'He found only dust.' },
        { en: 'give up', ar: 'يستسلم', example: 'He did not give up.' },
      ],
      rule: 'Regular verbs: + ed · Irregular verbs: احفظها · Negative: did not + base verb',
      examples: ['He stopped.', 'He rode north.', 'He did not give up.'],
      trap: 'بعد did not نستخدم الفعل الأساسي: did not give، وليس did not gave.',
      quiz: {
        question: 'He ___ back on his bike.',
        options: ['got', 'get', 'gotten'],
        correct: 0,
        note: 'got هي الماضي الشاذ لـ get.',
      },
      practice: [
        {
          title: 'Practice 1 · Yesterday',
          text: `Yesterday, I walked to school. I did not take the bus. I arrived early.`,
          questions: [
            { question: 'I ___ to school.', options: ['walked', 'walk', 'walking'], correct: 0, note: 'walk + ed = walked.' },
            { question: 'I ___ take the bus.', options: ['did not', 'do not', 'was not'], correct: 0, note: 'الماضي المنفي: did not + base.' },
          ],
        },
        {
          title: 'Practice 2 · She saw',
          text: `She saw a stranger. She stopped and listened. She did not run.`,
          questions: [
            { question: 'She ___ a stranger.', options: ['saw', 'see', 'seen'], correct: 0, note: 'saw هي ماضي see.' },
            { question: 'She ___ run.', options: ['did not', 'does not', 'is not'], correct: 0, note: 'did not + base.' },
          ],
        },
      ],
    },
  },

  // ---------------------------- Days Gone · B1 ----------------------------
  {
    id: 'post-if-the-world-ends-tomorrow',
    slug: 'if-the-world-ends-tomorrow',
    story_id: 'days-gone',
    level: 'B1',
    title: 'If the World Ends Tomorrow',
    caption_ar:
      'ماذا لو كان غداً آخر يوم؟ ديكن لا ينتظر النهاية. في هذا البوست هتتعلم First Conditional وتستخدمها في كلامك عن المستقبل.',
    caption_en: 'What if tomorrow is the last day? Learn the first conditional.',
    cover: 'forest',
    coverImage: '/images/library/days-gone/cover-3.jpg',
    hashtags: ['B1', 'Conditionals', 'Grammar', 'DaysGone'],
    likes: 3432,
    finished: 811,
    article_ids: ['if-the-world-ends-tomorrow-article', 'if-i-could-turn-back'],
    comments: [],
    lesson: {
      focus: 'First Conditional',
      minutes: 5,
      goals: ['تكوّن جملة شرطية', 'تستخدم will في النتيجة', 'تتجنب will بعد if'],
      passageTitle: 'Tomorrow',
      passage: `If the world ends tomorrow, Deacon will ride north. If he finds a safe place, he will build a camp. He will not wait for a perfect day. He will move now.`,
      passageAr: 'لو العالم ينتهي بكرة، ديكن هيركب شمال. لو لقى مكان آمن، هيبني مخيم. مش هيستنى يوم مثالي. هيتحرك دلوقتي.',
      vocab: [
        { en: 'safe', ar: 'آمن', example: 'He finds a safe place.' },
        { en: 'camp', ar: 'مخيم', example: 'He will build a camp.' },
        { en: 'wait', ar: 'ينتظر', example: 'He will not wait.' },
      ],
      rule: 'If + Present Simple, will + base verb',
      examples: ['If he finds a camp, he will stop.', 'If it rains, we will stay inside.'],
      trap: 'لا تضع will بعد if: نقول If he finds، وليس If he will find.',
      quiz: {
        question: 'If he ___ a safe place, he will stop.',
        options: ['finds', 'will find', 'found'],
        correct: 0,
        note: 'بعد if نستخدم المضارع البسيط.',
      },
      practice: [
        {
          title: 'Practice 1 · Weather',
          text: `If it rains, we will stay inside. We will watch a movie. If the power goes out, we will use candles.`,
          questions: [
            { question: 'If it ___ , we will stay inside.', options: ['rains', 'rain', 'will rain'], correct: 0, note: 'It ⇒ rains.' },
            { question: 'If the power ___ out, we will use candles.', options: ['goes', 'go', 'will go'], correct: 0, note: 'The power ⇒ goes.' },
          ],
        },
        {
          title: 'Practice 2 · Study',
          text: `If you study, you will pass. If you do not study, you will fail.`,
          questions: [
            { question: 'If you ___ , you will pass.', options: ['study', 'will study', 'studied'], correct: 0, note: 'المضارع بعد if.' },
            { question: 'If you do not study, you ___ .', options: ['will fail', 'fail', 'would fail'], correct: 0, note: 'النتيجة: will + base.' },
          ],
        },
      ],
    },
  },

  // ---------------------------- The Last of Us · A2 ----------------------------
  {
    id: 'post-the-last-goodbye',
    slug: 'the-last-goodbye',
    story_id: 'the-last-of-us',
    level: 'A2',
    title: 'The Last Goodbye',
    caption_ar:
      'لحظة صغيرة في The Last of Us فيها ذكرى كبيرة. هتتعلم أفعال الماضي الشاذة من خلال ساعة مكسورة وكلمة قالها Joel.',
    caption_en: 'A broken watch, a quiet memory, and irregular past verbs.',
    cover: 'forest',
    coverImage: '/images/library/the-last-of-us.jpg',
    hashtags: ['A2', 'PastSimple', 'IrregularVerbs', 'TheLastOfUs'],
    likes: 2870,
    finished: 640,
    comments: [],
    article_ids: [],
    lesson: {
      focus: 'Irregular Past Verbs',
      minutes: 5,
      goals: ['تحكي ذكرى قديمة', 'تستخدم held / kept / gave', 'تفرّق بين act و action'],
      passageTitle: 'The Watch',
      passage: `Joel held the watch in his hand. It was broken, but he did not throw it away. He remembered the day he got it. "You gave it to me," he said quietly. "I kept it."`,
      passageAr: 'جويل مسك الساعة في إيده. كانت مكسورة، لكنه مارماهاش. افتكر اليوم اللي خدها فيه. قال بهدوء: إنتِ ادتيهالي. أنا حفظتها.',
      vocab: [
        { en: 'held', ar: 'مسك / أمسك', example: 'He held the watch.' },
        { en: 'throw away', ar: 'يرمي', example: 'He did not throw it away.' },
        { en: 'kept', ar: 'حفظ / احتفظ', example: 'I kept it.' },
      ],
      rule: 'hold → held · keep → kept · give → gave · get → got',
      examples: ['She held my hand.', 'He kept the letter.', 'They gave us food.'],
      trap: 'لا تضيف ed للأفعال الشاذة: نقول held، وليس holded.',
      quiz: {
        question: 'He ___ the watch.',
        options: ['held', 'holded', 'hold'],
        correct: 0,
        note: 'held هي ماضي hold.',
      },
      practice: [
        {
          title: 'Practice 1 · The book',
          text: `Ellie found a book. She read the first page. She kept the book in her bag.`,
          questions: [
            { question: 'She ___ the first page.', options: ['read', 'readed', 'reads'], correct: 0, note: 'read تبقى read في الماضي.' },
            { question: 'She ___ the book.', options: ['kept', 'keeped', 'keeps'], correct: 0, note: 'keep → kept.' },
          ],
        },
        {
          title: 'Practice 2 · Leaving',
          text: `They left the city. They did not look back. They walked for hours.`,
          questions: [
            { question: 'They ___ the city.', options: ['left', 'leaved', 'leave'], correct: 0, note: 'leave → left.' },
            { question: 'They ___ look back.', options: ['did not', 'do not', 'was not'], correct: 0, note: 'النفي في الماضي: did not.' },
          ],
        },
      ],
    },
  },

  // ---------------------------- Red Dead Redemption 2 · A2 ----------------------------
  {
    id: 'post-a-stranger-at-the-camp',
    slug: 'a-stranger-at-the-camp',
    story_id: 'red-dead-2',
    level: 'A2',
    title: 'A Stranger at the Camp',
    caption_ar:
      'غريب وصل مخيم Arthur وهو مش شايل سلاح. من المقطع ده هتتعلم Present Continuous وتوصف اللي بيحصل دلوقتي.',
    caption_en: 'A stranger walks into camp. Learn the present continuous.',
    cover: 'road',
    coverImage: '/images/library/red-dead-2.jpg',
    hashtags: ['A2', 'PresentContinuous', 'Descriptions', 'RDR2'],
    likes: 1940,
    finished: 401,
    comments: [],
    article_ids: [],
    lesson: {
      focus: 'Present Continuous',
      minutes: 4,
      goals: ['توصف حدث بيحصل الآن', 'تستخدم am / is / are + ing', 'تفرّق بينه وبين الروتين'],
      passageTitle: 'By the Fire',
      passage: `Arthur is sitting by the fire. The camp is sleeping. A stranger is walking toward the tents. He is not carrying a gun. He is holding a map.`,
      passageAr: 'آرثر قاعد جنب النار. المخيم نايم. غريب ماشي ناحية الخيام. مش شايل مسدس. شايل خريطة.',
      vocab: [
        { en: 'stranger', ar: 'غريب', example: 'A stranger is walking.' },
        { en: 'tent', ar: 'خيمة', example: 'He walks toward the tents.' },
        { en: 'carry', ar: 'يحمل', example: 'He is not carrying a gun.' },
      ],
      rule: 'am / is / are + verb + ing',
      examples: ['I am waiting.', 'She is talking.', 'They are standing.'],
      trap: 'لا تنسى am / is / are: نقول He is holding، وليس He holding.',
      quiz: {
        question: 'The stranger ___ a map.',
        options: ['is holding', 'holds', 'holding'],
        correct: 0,
        note: 'الحدث بيحصل الآن ⇒ is holding.',
      },
      practice: [
        {
          title: 'Practice 1 · At camp',
          text: `I am waiting for Arthur. He is talking to a stranger. They are standing near the fire.`,
          questions: [
            { question: 'I ___ for Arthur.', options: ['am waiting', 'is waiting', 'wait'], correct: 0, note: 'I ⇒ am + ing.' },
            { question: 'They ___ near the fire.', options: ['are standing', 'is standing', 'stand'], correct: 0, note: 'They ⇒ are + ing.' },
          ],
        },
        {
          title: 'Practice 2 · Rain',
          text: `The rain is falling. The horses are eating. The camp is quiet.`,
          questions: [
            { question: 'The rain ___ .', options: ['is falling', 'are falling', 'falls'], correct: 0, note: 'The rain ⇒ is + ing.' },
            { question: 'The horses ___ .', options: ['are eating', 'is eating', 'eat'], correct: 0, note: 'The horses جمع ⇒ are + ing.' },
          ],
        },
      ],
    },
  },

  // ---------------------------- God of War · B1 ----------------------------
  {
    id: 'post-father-and-son',
    slug: 'father-and-son',
    story_id: 'god-of-war',
    level: 'B1',
    title: 'Father and Son',
    caption_ar:
      'Kratos أقوى، لكن Atreus أسرع وأذكى. المقارنة بينهم هتعلّمك Comparative Adjectives بشكل طبيعي جداً.',
    caption_en: 'Kratos is stronger. Atreus is faster. Learn comparatives.',
    cover: 'forest',
    coverImage: '/images/library/god-of-war.jpg',
    hashtags: ['B1', 'Comparatives', 'Adjectives', 'GodOfWar'],
    likes: 2215,
    finished: 522,
    comments: [],
    article_ids: [],
    lesson: {
      focus: 'Comparatives',
      minutes: 5,
      goals: ['تقارن بين شخصين', 'تستخدم -er / more', 'تعرف الشواذ better / worse'],
      passageTitle: 'Stronger Together',
      passage: `Kratos is stronger than most gods, but he is not wiser than his son. Atreus is younger, faster, and more curious. Together, they are better than they are alone.`,
      passageAr: 'كريتوس أقوى من معظم الآلهة، لكنه مش أحكم من ابنه. أتريوس أصغر وأسرع وأكثر فضولاً. مع بعض، هم أفضل من وحدهم.',
      vocab: [
        { en: 'stronger', ar: 'أقوى', example: 'Kratos is stronger.' },
        { en: 'curious', ar: 'فضولي', example: 'Atreus is more curious.' },
        { en: 'alone', ar: 'وحده', example: 'They are not alone.' },
      ],
      rule: 'Short adjective + er · Long adjective: more + adjective · than',
      examples: ['He is taller than me.', 'This path is safer.', 'A bow is more useful.'],
      trap: 'good → better، وليس gooder. bad → worse.',
      quiz: {
        question: 'Atreus is ___ than Kratos.',
        options: ['younger', 'more young', 'youngest'],
        correct: 0,
        note: 'young قصيرة ⇒ younger.',
      },
      practice: [
        {
          title: 'Practice 1 · Paths',
          text: `This path is safer than the road. The forest is darker, but it is shorter.`,
          questions: [
            { question: 'This path is ___ than the road.', options: ['safer', 'more safe', 'safest'], correct: 0, note: 'safe ⇒ safer.' },
            { question: 'The forest is ___ .', options: ['darker', 'more dark', 'darkest'], correct: 0, note: 'dark ⇒ darker.' },
          ],
        },
        {
          title: 'Practice 2 · Weapons',
          text: `A sword is heavier than an arrow. A bow is more useful in the trees.`,
          questions: [
            { question: 'A sword is ___ than an arrow.', options: ['heavier', 'more heavy', 'heaviest'], correct: 0, note: 'heavy ⇒ heavier.' },
            { question: 'A bow is ___ useful.', options: ['more', 'most', 'much'], correct: 0, note: 'صفة طويلة ⇒ more useful.' },
          ],
        },
      ],
    },
  },

  // ---------------------------- The Witcher 3 · B1 ----------------------------
  {
    id: 'post-a-contract-in-the-rain',
    slug: 'a-contract-in-the-rain',
    story_id: 'witcher-3',
    level: 'B1',
    title: 'A Contract in the Rain',
    caption_ar:
      'Geralt بيقول إن الوحش مش دايماً وحش. المقطع ده هيعلمك Relative Clauses — who / which / that — ووصل الجمل باحتراف.',
    caption_en: 'A witcher, a village, and a curse. Learn relative clauses.',
    cover: 'forest',
    coverImage: '/images/library/witcher-3.jpg',
    hashtags: ['B1', 'RelativeClauses', 'Grammar', 'TheWitcher'],
    likes: 1765,
    finished: 388,
    comments: [],
    article_ids: [],
    lesson: {
      focus: 'Relative Clauses',
      minutes: 5,
      goals: ['توصف شخص بـ who', 'توصف شيء بـ which / that', 'توصل جملتين بجملة واحدة'],
      passageTitle: 'The Curse',
      passage: `Geralt is a witcher who hunts monsters. He carries a sword that is made of silver. The village that hired him is afraid. "The creature which lives in the forest is not a monster," he says. "It is a curse."`,
      passageAr: 'جيرالت ويتشر بيصطاد الوحوش. بيحمل سيف مصنوع من الفضة. القرية اللي وظفته خايفة. بيقول: الكائن اللي عايش في الغابة مش وحش. ده لعنة.',
      vocab: [
        { en: 'hunt', ar: 'يصطاد', example: 'He hunts monsters.' },
        { en: 'hired', ar: 'وظّف', example: 'The village hired him.' },
        { en: 'curse', ar: 'لعنة', example: 'It is a curse.' },
      ],
      rule: 'who للأشخاص · which / that للأشياء · that يمكن استخدامها للاثنين',
      examples: ['The man who helped me is kind.', 'The sword that he carries is silver.'],
      trap: 'لا تستخدم what كـ relative pronoun: نقول the sword that he carries.',
      quiz: {
        question: 'The village ___ hired him is afraid.',
        options: ['that', 'who', 'what'],
        correct: 0,
        note: 'القرية شيء ⇒ that / which.',
      },
      practice: [
        {
          title: 'Practice 1 · The inn',
          text: `The man who owns the inn is friendly. The room that we rented is small.`,
          questions: [
            { question: 'The man ___ owns the inn is friendly.', options: ['who', 'which', 'where'], correct: 0, note: 'شخص ⇒ who.' },
            { question: 'The room ___ we rented is small.', options: ['that', 'who', 'where'], correct: 0, note: 'شيء ⇒ that.' },
          ],
        },
        {
          title: 'Practice 2 · Silver',
          text: `The sword that he carries is silver. The monster which lives here is old.`,
          questions: [
            { question: 'The sword ___ he carries is silver.', options: ['that', 'who', 'what'], correct: 0, note: 'شيء ⇒ that.' },
            { question: 'The monster ___ lives here is old.', options: ['which', 'who', 'where'], correct: 0, note: 'كائن ⇒ which / that.' },
          ],
        },
      ],
    },
  },

  // ---------------------------- Stranger Things · A2 ----------------------------
  {
    id: 'post-the-night-the-lights-went-out',
    slug: 'the-night-the-lights-went-out',
    story_id: 'stranger-things',
    level: 'A2',
    title: 'The Night the Lights Went Out',
    caption_ar:
      'الليلة اللي انطفت فيها الأنوار في Hawkins. هتتعلم Past Continuous وتوصف الجو والحدث اللي كان بيحصل قبل المفاجأة.',
    caption_en: 'The lights were flickering. Learn the past continuous.',
    cover: 'forest',
    coverImage: '/images/library/stranger-things.jpg',
    hashtags: ['A2', 'PastContinuous', 'Storytelling', 'StrangerThings'],
    likes: 3120,
    finished: 745,
    comments: [],
    article_ids: [],
    lesson: {
      focus: 'Past Continuous',
      minutes: 4,
      goals: ['توصف حدث كان مستمراً', 'تستخدم was / were + ing', 'تمزج الخلفية بالمفاجأة'],
      passageTitle: 'Hawkins, 1983',
      passage: `The lights were flickering. Will was riding home alone. The street was quiet, but something was moving in the trees. He was not imagining it. Then the lights went out.`,
      passageAr: 'الأنوار كانت بتومض. ويل كان راجع البيت لوحده. الشارع كان هادي، لكن حاجة كانت بتتحرك في الشجر. ماكانش بيتخيل. وبعدين الأنوار انطفت.',
      vocab: [
        { en: 'flicker', ar: 'يومض', example: 'The lights were flickering.' },
        { en: 'quiet', ar: 'هادي', example: 'The street was quiet.' },
        { en: 'imagine', ar: 'يتخيل', example: 'He was not imagining it.' },
      ],
      rule: 'was / were + verb + ing',
      examples: ['I was watching TV.', 'They were walking.', 'It was raining.'],
      trap: 'الخلفية بـ past continuous، والمفاجأة غالباً بـ past simple: I was walking when I heard a sound.',
      quiz: {
        question: 'The lights ___ flickering.',
        options: ['were', 'was', 'is'],
        correct: 0,
        note: 'The lights جمع ⇒ were.',
      },
      practice: [
        {
          title: 'Practice 1 · The phone',
          text: `I was watching TV when the phone rang. My sister was sleeping. The dog was barking.`,
          questions: [
            { question: 'I ___ TV.', options: ['was watching', 'were watching', 'watched'], correct: 0, note: 'I ⇒ was + ing.' },
            { question: 'The phone ___ .', options: ['rang', 'was ringing', 'rings'], correct: 0, note: 'المفاجأة ⇒ past simple.' },
          ],
        },
        {
          title: 'Practice 2 · The woods',
          text: `They were walking in the woods. It was raining. Suddenly, they heard a sound.`,
          questions: [
            { question: 'They ___ in the woods.', options: ['were walking', 'was walking', 'walked'], correct: 0, note: 'They ⇒ were + ing.' },
            { question: 'It ___ .', options: ['was raining', 'were raining', 'rains'], correct: 0, note: 'It ⇒ was + ing.' },
          ],
        },
      ],
    },
  },

  // ---------------------------- The Walking Dead · B1 ----------------------------
  {
    id: 'post-keep-moving',
    slug: 'keep-moving',
    story_id: 'walking-dead',
    level: 'B1',
    title: 'Keep Moving',
    caption_ar:
      'درس البقاء في The Walking Dead: أوامر قصيرة وواضحة. هتتعلم Imperatives و must / must not من غير حفظ زايد.',
    caption_en: 'Short commands that keep you alive. Learn imperatives and must.',
    cover: 'road',
    coverImage: '/images/library/walking-dead.jpg',
    hashtags: ['B1', 'Imperatives', 'Must', 'TheWalkingDead'],
    likes: 2590,
    finished: 603,
    comments: [],
    article_ids: [],
    lesson: {
      focus: 'Imperatives & must',
      minutes: 4,
      goals: ['تعطي أمراً واضحاً', 'تستخدم must للإلزام', 'تفرّق بين must not و don’t have to'],
      passageTitle: 'Before Dark',
      passage: `Do not stop. Keep moving. Stay quiet, and watch the road. You must find shelter before dark. You must not trust every stranger. The dead are slow, but they are many.`,
      passageAr: 'ما توقفش. كمّل. خليك هادي وراقب الطريق. لازم تلاقي مأوى قبل المغرب. ممنوع تثق في كل غريب. الموتى بطيئين، لكنهم كتير.',
      vocab: [
        { en: 'shelter', ar: 'مأوى', example: 'Find shelter before dark.' },
        { en: 'trust', ar: 'يثق', example: 'Do not trust every stranger.' },
        { en: 'stranger', ar: 'غريب', example: 'Not every stranger is a friend.' },
      ],
      rule: 'Imperative = base verb · must + base verb · must not = ممنوع',
      examples: ['Stay quiet.', 'Keep moving.', 'You must find shelter.'],
      trap: 'must not تعني «ممنوع»، وليست «مش لازم». «مش لازم» = do not have to.',
      quiz: {
        question: '___ moving.',
        options: ['Keep', 'Keeps', 'Keeping'],
        correct: 0,
        note: 'الأمر يبدأ بالفعل الأساسي: Keep.',
      },
      practice: [
        {
          title: 'Practice 1 · Stay together',
          text: `Stay calm. Do not run. Call for help. You must stay together.`,
          questions: [
            { question: '___ calm.', options: ['Stay', 'Stays', 'Staying'], correct: 0, note: 'الأمر = base verb.' },
            { question: 'You must ___ together.', options: ['stay', 'stays', 'staying'], correct: 0, note: 'must + base verb.' },
          ],
        },
        {
          title: 'Practice 2 · Stay quiet',
          text: `Do not open the door. Keep the lights off. You must be quiet.`,
          questions: [
            { question: '___ open the door.', options: ['Do not', 'Does not', 'Not do'], correct: 0, note: 'النفي الأمر: Do not + base.' },
            { question: 'You must ___ quiet.', options: ['be', 'are', 'being'], correct: 0, note: 'must + be.' },
          ],
        },
      ],
    },
  },

  // ---------------------------- Interstellar · B1 ----------------------------
  {
    id: 'post-farther-than-the-stars',
    slug: 'farther-than-the-stars',
    story_id: 'interstellar',
    level: 'B1',
    title: 'Farther Than the Stars',
    caption_ar:
      'في Interstellar، كوبر سافر أبعد من أي إنسان. من رحلته هتتعلم Present Perfect: تتكلم عن تجارب حصلت من غير ما تحدد وقت، وتفرّقها عن الماضي البسيط.',
    caption_en: 'A journey beyond the stars. Learn the present perfect.',
    cover: 'forest',
    coverImage: '/images/library/interstellar.jpg',
    hashtags: ['B1', 'PresentPerfect', 'Experiences', 'Interstellar'],
    likes: 2760,
    finished: 558,
    comments: [],
    article_ids: [],
    lesson: {
      focus: 'Present Perfect',
      minutes: 5,
      goals: ['تحكي عن تجربة بدون وقت محدد', 'تستخدم have / has + التصريف الثالث', 'تفرّق بينه وبين الماضي البسيط'],
      passageTitle: 'The Long Way Home',
      passage: `Cooper has travelled farther than any human. He has seen a planet where one hour is seven years. He has not returned home yet. "We have come too far," he says. "But we have not lost hope."`,
      passageAr: 'كوبر سافر أبعد من أي إنسان. شاف كوكب فيه الساعة الواحدة بسبع سنين. لسه ما رجعش البيت. بيقول: وصلنا بعيد جداً. لكن ما فقدناش الأمل.',
      vocab: [
        { en: 'travelled', ar: 'سافر', example: 'He has travelled far.' },
        { en: 'returned', ar: 'رجع', example: 'He has not returned yet.' },
        { en: 'hope', ar: 'أمل', example: 'We have not lost hope.' },
      ],
      rule: 'have / has + past participle — للخبرة أو شيء مستمر أثره للحاضر',
      examples: ['I have seen that movie.', 'She has finished her work.', 'They have not arrived yet.'],
      trap: 'لا تستخدم Present Perfect مع وقت انتهى: نقول I saw him yesterday، وليس I have seen him yesterday.',
      quiz: {
        question: 'Cooper ___ farther than any human.',
        options: ['has travelled', 'travelled yesterday', 'travel'],
        correct: 0,
        note: 'خبرة بدون وقت محدد ⇒ has travelled.',
      },
      practice: [
        {
          title: 'Practice 1 · Have you ever?',
          text: `I have visited many cities. I have never seen the ocean. Have you ever travelled alone?`,
          questions: [
            { question: 'I ___ many cities.', options: ['have visited', 'visited yesterday', 'visit'], correct: 0, note: 'تجربة بدون وقت ⇒ have + p.p.' },
            { question: 'I have ___ seen the ocean.', options: ['never', 'ever', 'yet'], correct: 0, note: 'never = أبداً.' },
          ],
        },
        {
          title: 'Practice 2 · Not yet',
          text: `She has not slept for two days. They have waited a long time. The ship has not arrived yet.`,
          questions: [
            { question: 'She ___ for two days.', options: ['has not slept', 'did not slept', 'not sleep'], correct: 0, note: 'has + not + p.p.' },
            { question: 'The ship has not arrived ___ .', options: ['yet', 'already', 'since'], correct: 0, note: 'yet في النفي.' },
          ],
        },
      ],
    },
  },
];
