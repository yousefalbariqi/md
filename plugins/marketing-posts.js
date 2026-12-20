// Presentation only: content continues to come from the author's Markdown.
export default function marketingPosts() {
  return (tree, file) => {
    if (!String(file.path).endsWith('الورقة التسويقية لعنوان.md')) return
    const text = node => node.value || (node.children || []).map(text).join('')
    const box = (tag, className, children = []) => ({ type: 'blockquote', data: { hName: tag, hProperties: { className: [className] } }, children })
    const nodes = []
    let card, notes
    for (const node of tree.children) {
      if (node.type === 'heading' && node.depth <= 3) {
        card = notes = undefined
        if (node.depth === 3 && text(node).startsWith('المنشور ')) {
          card = box('section', 'post-card')
          nodes.push(card)
        }
      }
      if (card && node.type === 'paragraph' && /^(المنهجية|التنفيذ والقياس)/.test(text(node))) {
        if (!notes) {
          notes = box('details', 'post-details', [{ type: 'paragraph', data: { hName: 'summary' }, children: [{ type: 'text', value: 'المنهجية والتنفيذ' }] }])
          card.children.push(notes)
        }
        notes.children.push(node)
      } else if (card) card.children.push(node)
      else nodes.push(node)
    }
    const result = []
    let chapter, grid
    for (const node of nodes) {
      if (node.type === 'heading' && node.depth === 2) {
        chapter = box('section', 'paper-chapter', [node])
        result.push(chapter)
        grid = undefined
        continue
      }
      if (chapter && node.data?.hProperties?.className?.includes('post-card')) {
        if (!grid) { grid = box('div', 'post-grid'); chapter.children.push(grid) }
        grid.children.push(node)
      } else if (chapter) { grid = undefined; chapter.children.push(node) }
      else if (node.type !== 'heading') {
        // The title and edition are displayed once, in the cover.
        continue
      }
    }
    tree.children = result
  }
}
