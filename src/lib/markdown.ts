const ALLOWED_LINK_PROTOCOL = /^(https?:\/\/|mailto:)/i

type ListType = 'ul' | 'ol'

type ListItem = {
  content: string
  taskChecked: boolean | null
  childLists: ListTree[]
}

type ListTree = {
  type: ListType
  items: ListItem[]
}

const escapeHtml = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')

const formatInline = (text: string) => {
  let output = escapeHtml(text)

  output = output.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_match, label: string, href: string) => {
    const safeHref = href.trim()
    if (!ALLOWED_LINK_PROTOCOL.test(safeHref)) {
      return label
    }
    return `<a href="${escapeHtml(safeHref)}" target="_blank" rel="noreferrer noopener">${label}</a>`
  })

  output = output.replace(/`([^`]+)`/g, '<code>$1</code>')
  output = output.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  output = output.replace(/~~([^~]+)~~/g, '<del>$1</del>')
  output = output.replace(/\*([^*]+)\*/g, '<em>$1</em>')

  return output
}

const makeHeading = (depth: number, text: string) =>
  `<h${depth}>${formatInline(text.trim())}</h${depth}>`

const makeParagraph = (lines: string[]) => `<p>${formatInline(lines.join(' ').trim())}</p>`

const makeBlockQuote = (lines: string[]) =>
  `<blockquote><p>${formatInline(lines.join('<br />').trim())}</p></blockquote>`

const makeCodeBlock = (lines: string[], language: string) => {
  const languageClass = language ? ` class="language-${escapeHtml(language)}"` : ''
  return `<pre><code${languageClass}>${escapeHtml(lines.join('\n'))}</code></pre>`
}

const countIndent = (value: string) => value.replaceAll('\t', '    ').length

const parseListLine = (rawLine: string) => {
  const match = rawLine.match(/^(\s*)([-*]|\d+\.)\s+(.+)$/)
  if (!match) return null

  let content = match[3].trim()
  let taskChecked: boolean | null = null

  const taskMatch = content.match(/^\[( |x|X)\]\s+(.*)$/)
  if (taskMatch) {
    taskChecked = taskMatch[1].toLowerCase() === 'x'
    content = taskMatch[2].trim()
  }

  return {
    indent: countIndent(match[1]),
    type: /^\d+\.$/.test(match[2]) ? ('ol' as const) : ('ul' as const),
    content,
    taskChecked,
  }
}

const renderListItem = (item: ListItem): string => {
  const contentHtml = formatInline(item.content)
  const childHtml = item.childLists.map((child) => renderList(child)).join('')

  if (item.taskChecked === null) {
    return `<li>${contentHtml}${childHtml}</li>`
  }

  const checkedAttribute = item.taskChecked ? ' checked' : ''
  return `<li class="task-list-item"><label><input type="checkbox" disabled${checkedAttribute} /><span>${contentHtml}</span></label>${childHtml}</li>`
}

const renderList = (list: ListTree): string => {
  const hasTaskItems = list.items.some((item) => item.taskChecked !== null)
  const className = hasTaskItems ? ' class="task-list"' : ''
  return `<${list.type}${className}>${list.items.map((item) => renderListItem(item)).join('')}</${list.type}>`
}

const parseListsAtIndent = (lines: string[], startIndex: number, indent: number) => {
  const lists: ListTree[] = []
  let index = startIndex

  while (index < lines.length) {
    const first = parseListLine(lines[index])
    if (!first || first.indent !== indent) break

    const list: ListTree = {
      type: first.type,
      items: [],
    }

    while (index < lines.length) {
      const current = parseListLine(lines[index])
      if (!current || current.indent !== indent || current.type !== list.type) break

      const item: ListItem = {
        content: current.content,
        taskChecked: current.taskChecked,
        childLists: [],
      }

      index += 1

      while (index < lines.length) {
        const child = parseListLine(lines[index])
        if (!child || child.indent <= indent) break

        const nested = parseListsAtIndent(lines, index, child.indent)
        item.childLists.push(...nested.lists)
        index = nested.nextIndex
      }

      list.items.push(item)
    }

    lists.push(list)
  }

  return {
    lists,
    nextIndex: index,
  }
}

const parseListBlock = (lines: string[], startIndex: number) => {
  const first = parseListLine(lines[startIndex])
  if (!first) return null

  const parsed = parseListsAtIndent(lines, startIndex, first.indent)
  if (parsed.lists.length === 0) return null

  return {
    html: parsed.lists.map((list) => renderList(list)).join(''),
    nextIndex: parsed.nextIndex,
  }
}

const parseTableRow = (line: string) =>
  line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim())

const hasTablePipe = (line: string) => line.includes('|')

const isTableDivider = (cells: string[]) =>
  cells.length > 0 && cells.every((cell) => /^:?-{3,}:?$/.test(cell))

const getTableAlignment = (cell: string) => {
  const trimmed = cell.trim()
  const hasLeft = trimmed.startsWith(':')
  const hasRight = trimmed.endsWith(':')

  if (hasLeft && hasRight) return 'center'
  if (hasRight) return 'right'
  if (hasLeft) return 'left'
  return null
}

const makeTableCell = (tag: 'th' | 'td', value: string, alignment: string | null) => {
  const style = alignment ? ` style="text-align:${alignment}"` : ''
  return `<${tag}${style}>${formatInline(value)}</${tag}>`
}

const parseTableBlock = (lines: string[], startIndex: number) => {
  const headerLine = lines[startIndex]
  const dividerLine = lines[startIndex + 1]

  if (!headerLine || !dividerLine) return null
  if (!hasTablePipe(headerLine) || !hasTablePipe(dividerLine)) return null

  const headerCells = parseTableRow(headerLine)
  const dividerCells = parseTableRow(dividerLine)

  if (headerCells.length === 0 || dividerCells.length !== headerCells.length) return null
  if (!isTableDivider(dividerCells)) return null

  const alignments = dividerCells.map((cell) => getTableAlignment(cell))

  let index = startIndex + 2
  const bodyRows: string[][] = []

  while (index < lines.length) {
    const currentLine = lines[index]
    if (!currentLine || currentLine.trim() === '' || !hasTablePipe(currentLine)) break

    const row = parseTableRow(currentLine)
    if (row.length !== headerCells.length) break

    bodyRows.push(row)
    index += 1
  }

  const headHtml = headerCells
    .map((cell, cellIndex) => makeTableCell('th', cell, alignments[cellIndex]))
    .join('')
  const bodyHtml = bodyRows
    .map((row) => {
      const cells = row
        .map((cell, cellIndex) => makeTableCell('td', cell, alignments[cellIndex]))
        .join('')
      return `<tr>${cells}</tr>`
    })
    .join('')

  return {
    html: `<div class="markdown-table-wrap"><table><thead><tr>${headHtml}</tr></thead>${bodyRows.length > 0 ? `<tbody>${bodyHtml}</tbody>` : ''}</table></div>`,
    nextIndex: index,
  }
}

export const markdownToHtml = (markdown: string) => {
  const lines = markdown.replaceAll('\r\n', '\n').split('\n')
  const html: string[] = []

  let paragraphBuffer: string[] = []
  let quoteBuffer: string[] = []
  let codeBuffer: string[] = []
  let codeLanguage = ''
  let inCodeBlock = false
  let index = 0

  const flushParagraph = () => {
    if (paragraphBuffer.length === 0) return
    html.push(makeParagraph(paragraphBuffer))
    paragraphBuffer = []
  }

  const flushQuote = () => {
    if (quoteBuffer.length === 0) return
    html.push(makeBlockQuote(quoteBuffer))
    quoteBuffer = []
  }

  const flushCode = () => {
    if (codeBuffer.length === 0 && !inCodeBlock) return
    html.push(makeCodeBlock(codeBuffer, codeLanguage))
    codeBuffer = []
    codeLanguage = ''
  }

  while (index < lines.length) {
    const rawLine = lines[index]
    const line = rawLine.trimEnd()

    if (inCodeBlock) {
      if (line.startsWith('```')) {
        inCodeBlock = false
        flushCode()
      } else {
        codeBuffer.push(rawLine)
      }
      index += 1
      continue
    }

    if (line.startsWith('```')) {
      flushParagraph()
      flushQuote()
      inCodeBlock = true
      codeLanguage = line.replace('```', '').trim().toLowerCase()
      index += 1
      continue
    }

    if (line.trim() === '') {
      flushParagraph()
      flushQuote()
      index += 1
      continue
    }

    const headingMatch = line.match(/^(#{1,6})\s+(.+)$/)
    if (headingMatch) {
      flushParagraph()
      flushQuote()
      html.push(makeHeading(headingMatch[1].length, headingMatch[2]))
      index += 1
      continue
    }

    const tableBlock = parseTableBlock(lines, index)
    if (tableBlock) {
      flushParagraph()
      flushQuote()
      html.push(tableBlock.html)
      index = tableBlock.nextIndex
      continue
    }

    const listBlock = parseListBlock(lines, index)
    if (listBlock) {
      flushParagraph()
      flushQuote()
      html.push(listBlock.html)
      index = listBlock.nextIndex
      continue
    }

    const quoteMatch = line.match(/^>\s?(.*)$/)
    if (quoteMatch) {
      flushParagraph()
      quoteBuffer.push(quoteMatch[1])
      index += 1
      continue
    }
    flushQuote()

    paragraphBuffer.push(line)
    index += 1
  }

  flushParagraph()
  flushQuote()

  if (inCodeBlock) {
    flushCode()
  }

  return html.join('\n')
}
