// ============================================================
//  مخزن تقدّم القارئ — localStorage فقط، بلا خادم.
//  كل الصفحات تقرأ وتكتب من هنا حتى يبقى المنطق موحّداً.
// ============================================================

export const LIB_KEYS = {
  likes: 'cormozi:lib:likes',
  completed: 'cormozi:lib:completed',
  savedPosts: 'cormozi:lib:savedPosts',
  savedArticles: 'cormozi:lib:savedArticles',
  challenges: 'cormozi:lib:challenges',
  practiceQuiz: 'cormozi:lib:practiceQuiz',
  articleQuiz: 'cormozi:lib:articleQuiz',
  activity: 'cormozi:lib:activity',
} as const;

export type SaveType = 'post' | 'article';

const online = () => typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';

export function readMap<T = number>(key: string): Record<string, T> {
  if (!online()) return {};
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as Record<string, T>) : {};
  } catch {
    return {};
  }
}

export function writeMap(key: string, value: Record<string, unknown>): void {
  if (!online()) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore */
  }
}

export function readList(key: string): string[] {
  if (!online()) return [];
  try {
    const raw = window.localStorage.getItem(key);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(parsed) ? (parsed as string[]) : [];
  } catch {
    return [];
  }
}

function writeList(key: string, value: string[]): void {
  if (!online()) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore */
  }
}

export function saveKey(type: SaveType): string {
  return type === 'post' ? LIB_KEYS.savedPosts : LIB_KEYS.savedArticles;
}

export function isSaved(type: SaveType, id: string): boolean {
  return Boolean(readMap<boolean>(saveKey(type))[id]);
}

export function toggleSaved(type: SaveType, id: string): boolean {
  const map = readMap<boolean>(saveKey(type));
  const next = !map[id];
  if (next) map[id] = true;
  else delete map[id];
  writeMap(saveKey(type), map);
  touchActivity();
  return next;
}

/** يسجّل اليوم في سجل النشاط — يُستخدم لحساب الستريك */
export function touchActivity(): void {
  if (!online()) return;
  const today = new Date().toISOString().slice(0, 10);
  const days = readList(LIB_KEYS.activity);
  if (!days.includes(today)) {
    days.push(today);
    writeList(LIB_KEYS.activity, days.slice(-180));
  }
}

/** عدد الأيام المتتالية حتى اليوم (أو حتى أمس لو لم يسجّل اليوم بعد) */
export function getStreak(): number {
  const days = new Set(readList(LIB_KEYS.activity));
  if (days.size === 0) return 0;

  const key = (d: Date) => d.toISOString().slice(0, 10);
  const cursor = new Date();
  if (!days.has(key(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
    if (!days.has(key(cursor))) return 0;
  }

  let count = 0;
  while (days.has(key(cursor))) {
    count += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return count;
}

export function countKeys(map: Record<string, unknown>, prefix?: string): number {
  const keys = Object.keys(map);
  return prefix ? keys.filter((k) => k.startsWith(prefix)).length : keys.length;
}

/** هل بدأ القارئ هذا البوست (تحدي أو تدريب) دون إكماله؟ */
export function postStarted(postId: string): boolean {
  const challenges = readMap(LIB_KEYS.challenges);
  const practice = readMap(LIB_KEYS.practiceQuiz);
  return Boolean(challenges[`${postId}-lesson`] !== undefined || countKeys(practice, postId) > 0);
}
