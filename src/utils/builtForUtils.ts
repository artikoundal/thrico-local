/**
 * Convert an inline semicolon-separated CSS declaration string to a React style object.
 */
export function parseInlineStyle(styleStr) {
  if (!styleStr || typeof styleStr !== 'string') return undefined;
  const result = {};
  for (const decl of styleStr.split(';')) {
    const colon = decl.indexOf(':');
    if (colon === -1) continue;
    const rawProp = decl.slice(0, colon).trim();
    const val = decl.slice(colon + 1).trim();
    if (!rawProp || !val) continue;
    const key = rawProp.startsWith('--')
      ? rawProp
      : rawProp.replace(/-([a-z])/g, (_, ch) => ch.toUpperCase());
    result[key] = val;
  }
  return Object.keys(result).length ? result : undefined;
}

/**
 * Prefix SVG defs IDs (filters, gradients, clipPaths, patterns, masks) so multiple instances never clash.
 */
export function scopeSvgIds(svgHtml, uniquePrefix) {
  if (!svgHtml || !uniquePrefix) return svgHtml;
  const ids = new Set<string>();
  for (const match of svgHtml.matchAll(/\sid="([^"]+)"/g)) {
    const id = match[1];
    // Preserve interactive DOM targets used directly by component selectors
    if (id !== 'card-domain' && id !== 'c3-domain-text' && id !== 'c3-cursor' && id !== 'c3-check-badge') {
      ids.add(id);
    }
  }
  if (!ids.size) return svgHtml;

  let scoped = svgHtml;
  for (const id of ids) {
    const escaped = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const nextId = `${uniquePrefix}_${id}`;
    scoped = scoped
      .replace(new RegExp(`id="${escaped}"`, 'g'), `id="${nextId}"`)
      .replace(new RegExp(`url\\(#${escaped}\\)`, 'g'), `url(#${nextId})`)
      .replace(new RegExp(`href="#${escaped}"`, 'g'), `href="#${nextId}"`);
  }
  return scoped;
}

