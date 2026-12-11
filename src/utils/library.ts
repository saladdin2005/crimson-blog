import type { Comment, Level } from '../data/library/types';

// ============================================================
//  أدوات المكتبة: مسارات + محرّك وسوم {{en:...}} + عدّادات
// ============================================================

export function libraryPath(lang: string, ...parts: string[]): string {
  const base = `/${lang}/category/langprogs/library`;
  const clean = parts.filter(Boolean).map((p) => p.replace(/^\/+|\/+$/g, ''));
  return clean.length ? `${base}/${clean.join('/')}` : base;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** يحوّل **نص** إلى غامق داخل نص مهرَّب */
function inlineMarkup(escaped: string): string {
  return escaped.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}

/** يعزل الكلمات اللاتينية داخل النص العربي حتى لا يختل ترتيبها */
function autoBidi(escaped: string): string {
  // لا نلمس كيانات HTML مثل &quot; أو &amp;
  return escaped
    .split(/(&[a-zA-Z#0-9]+;)/)
    .map((part) =>
      /^&[a-zA-Z#0-9]+;$/.test(part)
        ? part
        : part.replace(
            /([A-Za-z][A-Za-z0-9'’\-.,!?;:&%()\/]*(?:\s+[A-Za-z0-9][A-Za-z0-9'’\-.,!?;:&%()\/]*)*)/g,
            '<bdi dir="ltr">$1</bdi>',
          ),
    )
    .join('');
}

function renderPlain(text: string): string {
  return inlineMarkup(autoBidi(escapeHtml(text)));
}

/**
 * يرسم النص العربي مع إبراز الإنجليزية.
 * الصيغة: {{en:الكلمة|المعنى|المثال}}
 * الناتج: زر قابل للنقر يفتح بطاقة المعنى (bottom sheet).
 */
export function renderRich(text: string): string {
  let out = '';
  const re = /\{\{en:([^}]*)\}\}/g;
  let last = 0;
  let match: RegExpExecArray | null;

  while ((match = re.exec(text))) {
    out += renderPlain(text.slice(last, match.index));
    const [en = '', meaning = '', example = ''] = match[1].split('|');
    out += `<button type="button" class="lib-en" data-en="${escapeHtml(en)}" data-meaning="${escapeHtml(
      meaning,
    )}" data-example="${escapeHtml(example)}" lang="en" dir="ltr">${escapeHtml(en)}</button>`;
    last = match.index + match[0].length;
  }
  out += renderPlain(text.slice(last));
  return out;
}

/**
 * يرسم مقطعاً إنجليزياً مع إبراز الكلمات.
 * لا يعزل الحروف تلقائياً لأن النص كله LTR.
 */
export function renderEnglish(text: string): string {
  let out = '';
  const re = /\{\{en:([^}]*)\}\}/g;
  let last = 0;
  let match: RegExpExecArray | null;

  while ((match = re.exec(text))) {
    out += inlineMarkup(escapeHtml(text.slice(last, match.index)));
    const [en = '', meaning = '', example = ''] = match[1].split('|');
    out += `<button type="button" class="lib-en" data-en="${escapeHtml(en)}" data-meaning="${escapeHtml(
      meaning,
    )}" data-example="${escapeHtml(example)}" lang="en" dir="ltr">${escapeHtml(en)}</button>`;
    last = match.index + match[0].length;
  }
  out += inlineMarkup(escapeHtml(text.slice(last)));
  return out;
}

/** عدد خطوات ثريد الدرس كما تظهر في الواجهة */
export function lessonThreadCount(): number {
  return 6;
}

export function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, '')}K`;
  return String(n);
}

export function flattenComments(comments: Comment[]): Comment[] {
  const out: Comment[] = [];
  for (const c of comments) {
    out.push(c);
    if (c.replies) out.push(...c.replies);
  }
  return out;
}

export const levelOrder: Level[] = ['A1', 'A2', 'B1', 'B2'];
