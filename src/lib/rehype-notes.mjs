/**
 * Small adjustments to rendered Markdown:
 *  - an image with a title becomes a figure with a caption
 *  - links written as /page/ or other-note.md work under any base path
 *  - wide equations and tables scroll inside their own block
 */
export function rehypeNotes({ base = '/' } = {}) {
  const root = base.replace(/\/$/, '');

  const isBlank = (node) => node.type === 'text' && node.value.trim() === '';

  const fixUrl = (url) => {
    if (typeof url !== 'string') return url;
    const note = url.match(/^(?:\.\/)?([\w-]+)\.md(#.*)?$/);
    if (note) return `${root}/notes/${note[1]}/${note[2] ?? ''}`;
    return url.startsWith('/') && !url.startsWith('//') ? root + url : url;
  };

  const visit = (parent) => {
    parent.children = parent.children.map((node) => {
      if (node.type !== 'element') return node;
      const props = (node.properties ??= {});
      const classes = [].concat(props.className ?? []);

      if (classes.includes('katex-display')) {
        Object.assign(props, { tabIndex: 0, role: 'group', ariaLabel: 'Equation' });
        return node;
      }
      if (node.tagName === 'a') props.href = fixUrl(props.href);
      if (node.tagName === 'img') props.src = fixUrl(props.src);

      if (node.tagName === 'p') {
        const content = node.children.filter((child) => !isBlank(child));
        const [image] = content;
        if (content.length === 1 && image.tagName === 'img' && image.properties.title) {
          const { title, ...rest } = image.properties;
          image.properties = { ...rest, src: fixUrl(rest.src) };
          return {
            type: 'element',
            tagName: 'figure',
            properties: {},
            children: [
              image,
              { type: 'element', tagName: 'figcaption', properties: {}, children: [{ type: 'text', value: title }] },
            ],
          };
        }
      }

      visit(node);

      if (node.tagName === 'table') {
        return {
          type: 'element',
          tagName: 'div',
          properties: { className: ['table-scroll'], tabIndex: 0, role: 'group', ariaLabel: 'Table' },
          children: [node],
        };
      }
      return node;
    });
  };

  return (tree) => visit(tree);
}
