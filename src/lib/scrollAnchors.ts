/** Absolute document-space top offset of an element by id, or 0 if not found. */
export function getElementTop(id: string): number {
  const el = document.getElementById(id);
  if (!el) return 0;
  return el.getBoundingClientRect().top + window.scrollY;
}
