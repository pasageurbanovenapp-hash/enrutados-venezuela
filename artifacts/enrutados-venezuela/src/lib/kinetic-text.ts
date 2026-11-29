/**
 * Divide el texto de un elemento en palabras enmascaradas para el revelado
 * cinético: cada palabra queda dentro de `<span class="kt-w">` (la máscara
 * con overflow oculto) envolviendo `<span class="kt-wi">` (la que se mueve).
 *
 * Respeta la estructura interna (em, span, strong): recorre los nodos de
 * texto y envuelve palabra por palabra, conservando los espacios originales.
 * Es idempotente: un elemento ya dividido no se vuelve a tocar.
 */

const WORD_SPLIT = /(\s+)/;

export function splitIntoMaskedWords(root: HTMLElement): void {
  if (root.dataset.ktSplit === 'true') return;
  root.dataset.ktSplit = 'true';

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const textNodes: Text[] = [];
  while (walker.nextNode()) {
    const node = walker.currentNode as Text;
    if (node.nodeValue && node.nodeValue.trim().length > 0) textNodes.push(node);
  }

  let index = 0;
  for (const node of textNodes) {
    const fragment = document.createDocumentFragment();
    for (const part of (node.nodeValue ?? '').split(WORD_SPLIT)) {
      if (!part) continue;
      if (/^\s+$/.test(part)) {
        fragment.appendChild(document.createTextNode(part));
        continue;
      }
      const mask = document.createElement('span');
      mask.className = 'kt-w';
      const inner = document.createElement('span');
      inner.className = 'kt-wi';
      inner.style.setProperty('--i', String(index));
      inner.textContent = part;
      mask.appendChild(inner);
      fragment.appendChild(mask);
      index += 1;
    }
    node.parentNode?.replaceChild(fragment, node);
  }
}
