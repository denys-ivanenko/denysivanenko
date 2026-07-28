/**
 * Minimal inline-markdown renderer for the hand-written strings in `src/data`.
 *
 * Those strings are authored by us, not by users, but they still get escaped
 * first so a stray `<` in a bullet can never become markup. Only `**bold**` and
 * `*italic*` are supported — anything richer belongs in a content collection
 * Markdown file, not in a data module.
 */

const escapeHtml = (input: string): string =>
  input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export function inlineMarkdown(input: string): string {
  return escapeHtml(input)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>');
}
