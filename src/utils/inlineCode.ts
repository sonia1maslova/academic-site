/** Escape plain text before adding markup for single-backtick code spans. */
export function inlineCode(text: string): string {
  const escaped = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
  return escaped.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
}
