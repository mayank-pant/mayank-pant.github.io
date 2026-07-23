import { createContentLoader } from 'vitepress'

export default createContentLoader('posts/*.md', {
  render: true,
  transform(raw) {
    return raw
      .map((post) => {
        const { url, frontmatter, html } = post

        let excerpt = ''

        if (html && typeof html === 'string') {
          const cleaned = html
            .replace(/<[^>]+>/g, '')
            .replace(/\s+/g, ' ')
            .trim()

          const noZeroWidth = cleaned.replace(/[\u200B-\u200D\uFEFF]/g, '').replace(/&ZeroWidthSpace;/g, '')
          excerpt = noZeroWidth.length > 350 ? noZeroWidth.slice(0, 347) + '...' : noZeroWidth
        }

        return {
          url,
          title: frontmatter?.title || 'Untitled',
          excerpt
        }
      })
      .sort((a, b) => a.url.localeCompare(b.url))
  }
})
