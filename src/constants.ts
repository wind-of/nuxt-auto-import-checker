// Список стандартных HTML тегов и Vue компонентов
export const HTML_TAGS = new Set([
  'div', 'span', 'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'ul', 'ol', 'li', 'a', 'img', 'button', 'input', 'form',
  'header', 'footer', 'section', 'article', 'nav', 'aside',
  'strong', 'em', 'i', 'b', 'br', 'hr', 'label', 'select',
  'option', 'textarea', 'table', 'tr', 'td', 'th', 'thead',
  'tbody', 'tfoot', 'caption', 'small', 'pre', 'code',
  'main', 'svg', 'path', 'rect', 'd', 'g', 'text', 'use',
  'pattern', 'defs', 'line', 'circle', 'marker', 'clipPath',
  'mask', 'animate', 'animateMotion', 'animateTransform',
  'polygon', 'u', 'component', // Vue динамический компонент
  'data', 'time', 'output', 'template' // Дополнительные HTML теги
])