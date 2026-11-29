import { defineHastPlugin } from 'satteri';

const labels = {
  NOTE: 'Note',
  TIP: 'Tip',
  WARNING: 'Warning',
  CAUTION: 'Caution',
};

function stripPrefix(node, remaining, ctx) {
  if (remaining <= 0 || !node) return 0;
  if (node.type === 'text') {
    const value = node.value ?? '';
    if (value.length <= remaining) {
      ctx.removeNode(node);
      return remaining - value.length;
    }
    ctx.setField(node, 'value', value.slice(remaining));
    return 0;
  }
  if (Array.isArray(node.children)) {
    for (const child of [...node.children]) {
      remaining = stripPrefix(child, remaining, ctx);
      if (remaining <= 0) break;
    }
  }
  return remaining;
}

export const prosePlugins = [
  defineHastPlugin({
    name: 'prose-extras',
    element: {
      filter: ['blockquote', 'table'],
      visit(node, ctx) {
        if (node.tagName === 'blockquote') {
          const text = ctx.textContent(node);
          const match = text.match(/^\s*\[!(NOTE|TIP|WARNING|CAUTION)\]\s*/);
          if (!match) return;
          const kind = match[1];
          ctx.setField(node, 'tagName', 'aside');
          ctx.setProperty(node, 'className', ['callout', `callout-${kind.toLowerCase()}`]);
          ctx.setProperty(node, 'data-label', labels[kind]);
          stripPrefix(node, match[0].length, ctx);
          return;
        }

        if (node.tagName !== 'table') return;
        const parent = ctx.parent(node);
        const className = parent?.type === 'element' ? parent.properties?.className : undefined;
        const classes = Array.isArray(className) ? className : className ? [className] : [];
        if (classes.includes('table-wrap')) return;
        ctx.wrapNode(node, {
          type: 'element',
          tagName: 'div',
          properties: { className: ['table-wrap'] },
          children: [],
        });
      },
    },
  }),
];
