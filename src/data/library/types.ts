// ============================================================
//  أنواع بيانات مكتبة قرمزي (Cormozi Story Library)
//  كل المحتوى ثابت (static) — لا خادم ولا ذكاء اصطناعي.
// ============================================================

export type Level = 'A1' | 'A2' | 'B1' | 'B2';
export type StoryKind = 'game' | 'series' | 'movie';

export interface Bot {
  id: string;
  handle: string;
  name: string;
  emoji: string;
  /** لون الحلقة حول الصورة الرمزية */
  color: string;
  /** ملاحظة شخصية للمحتوى (لا تُعرض للقارئ) */
  personality: string;
}

export interface Story {
  id: string;
  title: { ar: string; en: string };
  slug: string;
  accent_color: string;
  /** نمط الغلاف المرسوم (SVG) */
  cover: 'forest' | 'road' | 'bike';
  /** game | series | movie */
  kind: StoryKind;
  emoji: string;
  /** صورة دائرية/غلاف حقيقية داخل public */
  coverImage?: string;
}

export interface Challenge {
  question: string;
  options: string[];
  /** فهرس الإجابة الصحيحة */
  correct: number;
  /** ملاحظة تظهر بعد الإجابة */
  note: string;
}

export interface Comment {
  id: string;
  bot_id: string;
  /** نص عربي مع وسوم {{en:الكلمة|المعنى|المثال}} */
  text: string;
  likes: number;
  time_label: string;
  replies?: Comment[];
  challenge?: Challenge;
}

export interface LessonVocab {
  en: string;
  ar: string;
  example: string;
}

export interface LessonPractice {
  title: string;
  /** مقطع إنجليزي قصير — يدعم {{en:...}} */
  text: string;
  questions: QuizItem[];
}

export interface Lesson {
  /** اسم القاعدة كما تظهر في الواجهة */
  focus: string;
  /** ماذا سيتعلم القارئ — 3 نقاط قصيرة */
  goals: string[];
  /** عنوان المقطع */
  passageTitle: string;
  /** المقطع الإنجليزي — يدعم {{en:...}} و **غامق** */
  passage: string;
  /** شرح عربي قصير لسياق المقطع */
  passageAr: string;
  /** 3 كلمات أساسية */
  vocab: LessonVocab[];
  /** القاعدة في سطر واضح */
  rule: string;
  /** أمثلة على القاعدة */
  examples: string[];
  /** الخطأ الشائع */
  trap: string;
  /** تحدي سريع داخل الثريد */
  quiz: Challenge;
  /** مدة تقريبية */
  minutes: number;
  /** مقطعين إضافيين + أسئلة */
  practice: LessonPractice[];
}

export interface Post {
  id: string;
  slug: string;
  story_id: string;
  level: Level;
  title: string;
  caption_ar: string;
  caption_en: string;
  /** نمط الغلاف المرسوم (احتياطي) */
  cover: 'forest' | 'road' | 'bike';
  /** صورة غلاف حقيقية داخل public */
  coverImage?: string;
  /** طريقة عرض الغلاف: cover للصور الطولية، contain للشعارات العريضة */
  coverFit?: 'cover' | 'contain';
  hashtags: string[];
  likes: number;
  /** عدد من أكملوا البوست مسبقاً */
  finished: number;
  comments: Comment[];
  article_ids: string[];
  /** الدرس المنظم داخل ثريد التعليقات */
  lesson: Lesson;
}

export interface QuizItem {
  question: string;
  options: string[];
  correct: number;
  note: string;
}

export interface ArticleBlock {
  type: 'p' | 'h2' | 'quote';
  text: string;
}

export interface Article {
  id: string;
  post_id: string;
  title: string;
  level: Level;
  read_minutes: number;
  hashtags: string[];
  /** فقرات المقال — تدعم وسوم {{en:...}} و **غامق** */
  body: ArticleBlock[];
  takeaway: string[];
  quiz: QuizItem[];
}
