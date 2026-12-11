import type { Story } from './types';

// ============================================================
//  القصص — أضف قصة جديدة هنا ثم اربطها بالبوستات عبر story_id.
//  الأغلفة صور حقيقية داخل public/images/library.
// ============================================================
export const stories: Record<string, Story> = {
  'days-gone': {
    id: 'days-gone',
    title: { ar: 'Days Gone', en: 'Days Gone' },
    slug: 'days-gone',
    accent_color: '#7a2e1d',
    cover: 'forest',
    kind: 'game',
    emoji: '🏍️',
    coverImage: '/images/library/days-gone.jpg',
  },
  'the-last-of-us': {
    id: 'the-last-of-us',
    title: { ar: 'The Last of Us', en: 'The Last of Us' },
    slug: 'the-last-of-us',
    accent_color: '#4f6b3f',
    cover: 'forest',
    kind: 'game',
    emoji: '🍄',
    coverImage: '/images/library/the-last-of-us.jpg',
  },
  'red-dead-2': {
    id: 'red-dead-2',
    title: { ar: 'Red Dead Redemption 2', en: 'Red Dead Redemption 2' },
    slug: 'red-dead-2',
    accent_color: '#8b4a2f',
    cover: 'road',
    kind: 'game',
    emoji: '🤠',
    coverImage: '/images/library/red-dead-2.jpg',
  },
  'god-of-war': {
    id: 'god-of-war',
    title: { ar: 'God of War', en: 'God of War' },
    slug: 'god-of-war',
    accent_color: '#8c3b2a',
    cover: 'forest',
    kind: 'game',
    emoji: '🪓',
    coverImage: '/images/library/god-of-war.jpg',
  },
  'witcher-3': {
    id: 'witcher-3',
    title: { ar: 'The Witcher 3', en: 'The Witcher 3' },
    slug: 'witcher-3',
    accent_color: '#5b4a3a',
    cover: 'forest',
    kind: 'game',
    emoji: '🐺',
    coverImage: '/images/library/witcher-3.jpg',
  },
  'stranger-things': {
    id: 'stranger-things',
    title: { ar: 'Stranger Things', en: 'Stranger Things' },
    slug: 'stranger-things',
    accent_color: '#7b2c3b',
    cover: 'forest',
    kind: 'series',
    emoji: '🔦',
    coverImage: '/images/library/stranger-things.jpg',
  },
  'walking-dead': {
    id: 'walking-dead',
    title: { ar: 'The Walking Dead', en: 'The Walking Dead' },
    slug: 'walking-dead',
    accent_color: '#556247',
    cover: 'road',
    kind: 'series',
    emoji: '🧟',
    coverImage: '/images/library/walking-dead.jpg',
  },
  interstellar: {
    id: 'interstellar',
    title: { ar: 'Interstellar', en: 'Interstellar' },
    slug: 'interstellar',
    accent_color: '#2f4858',
    cover: 'forest',
    kind: 'movie',
    emoji: '🚀',
    coverImage: '/images/library/interstellar.jpg',
  },
};

/** ألوان المستويات المستخدمة في الشرائح */
export const levelColors: Record<string, string> = {
  A1: '#3f7d5a',
  A2: '#4f8a8b',
  B1: '#b06a2c',
  B2: '#7b6cc4',
};
