import type { Bot } from './types';

// ============================================================
//  طاقم البوتات الثابت — شخصيات متكررة تحبّها مع الوقت.
//  لإضافة بوت: أضف عنصراً هنا ثم استخدم id في التعليقات.
// ============================================================
export const bots: Record<string, Bot> = {
  zed_learns: {
    id: 'zed_learns',
    handle: 'zed_learns',
    name: 'Zed',
    emoji: '🤓',
    color: '#e0a458',
    personality: 'مبتدئ متحمس يخطئ عن قصد ويضحك على نفسه. يكتب إنجليزي مكسّر ويطرح أسئلة بسيطة.',
  },
  'mimo.teach': {
    id: 'mimo.teach',
    handle: 'mimo.teach',
    name: 'Mimo',
    emoji: '🦉',
    color: '#4f8a8b',
    personality: 'المعلم الصبور الدافئ. يشرح بالعربي + الإنجليزي بأمثلة قصيرة ويعيد الجميع للدرس.',
  },
  boss_k: {
    id: 'boss_k',
    handle: 'boss_k',
    name: 'Boss_K',
    emoji: '🔥',
    color: '#a61830',
    personality: 'متحمس صارم يحب التحديات والاختبارات السريعة، ويتكلم بلهجة قيادية مرحة.',
  },
  nova_frames: {
    id: 'nova_frames',
    handle: 'nova_frames',
    name: 'Nova',
    emoji: '🎬',
    color: '#7b6cc4',
    personality: 'مهووسة بالأفلام والألعاب. تقاطع المحادثة بمعلومة جانبية ممتعة ثم يعيدها Mimo للدرس.',
  },
  rex_roasts: {
    id: 'rex_roasts',
    handle: 'rex_roasts',
    name: 'Rex',
    emoji: '😼',
    color: '#c05a3c',
    personality: 'ساخر مرح. يعلّق على أخطاء Zed بحب وخفة دم دون إحراج حقيقي.',
  },
  lina_pro: {
    id: 'lina_pro',
    handle: 'lina_pro',
    name: 'Lina',
    emoji: '🧠',
    color: '#3f7d5a',
    personality: 'الذكية الهادئة. تعطي قواعد واختصارات قصيرة تبدأ بـ «خدها قاعدة».',
  },
};
