import {
  htmlToPortableText,
  type DeserializerRule,
  type HtmlToPortableTextOptions,
} from '@portabletext/html'
import {compileSchema, defineSchema} from '@portabletext/schema'
import type {PortableTextBlock, PortableTextSpan, TypedObject} from 'sanity'

export interface RichTableColumnHeader {
  _type: 'columnHeader'
  _key: string
  cellIndex: number
  title?: string
}

export interface RichTableCell {
  _type: 'richTableCell'
  _key: string
  content: PortableTextBlock[]
}

export interface RichTableRow {
  _type: 'row'
  _key: string
  title?: string
  cells: RichTableCell[]
}

export interface RichTableBlockValue {
  _type: 'richTableBlock'
  _key: string
  hasColumnTitles: boolean
  hasRowTitles: boolean
  columnHeaders: RichTableColumnHeader[]
  rows: RichTableRow[]
}

export type ParseHtmlFn = NonNullable<HtmlToPortableTextOptions['parseHtml']>

export interface ParseHtmlClipboardOptions {
  keyGenerator?: () => string
  parseHtml?: ParseHtmlFn
}

const SKIPPED_HTML_TAGS = new Set([
  'style',
  'script',
  'noscript',
  'meta',
  'link',
  'colgroup',
  'col',
  'title',
])

const STYLE_MARK_RULES: DeserializerRule[] = [
  {
    deserialize(el) {
      if (isDomElement(el) && SKIPPED_HTML_TAGS.has(getTagName(el))) {
        return []
      }
      return undefined
    },
  },
  {
    deserialize(el, next) {
      if (!isDomElement(el)) return undefined
      const tag = getTagName(el)
      if (tag === 'u') {
        return {
          _type: '__decorator',
          name: 'underline',
          children: next(el.childNodes) ?? [],
        } as unknown as TypedObject
      }
      if (tag === 'span') {
        const style = el.getAttribute('style') || ''
        let nodes = next(el.childNodes)
        if (!nodes) return undefined

        if (/text-decoration\s*:\s*[^;]*underline/i.test(style)) {
          nodes = {
            _type: '__decorator',
            name: 'underline',
            children: Array.isArray(nodes) ? nodes : [nodes],
          } as unknown as TypedObject
        }
        if (/font-style\s*:\s*italic/i.test(style)) {
          nodes = {
            _type: '__decorator',
            name: 'em',
            children: Array.isArray(nodes) ? nodes : [nodes],
          } as unknown as TypedObject
        }
        if (/font-weight\s*:\s*(bold|[6-9]\d{2})/i.test(style)) {
          nodes = {
            _type: '__decorator',
            name: 'strong',
            children: Array.isArray(nodes) ? nodes : [nodes],
          } as unknown as TypedObject
        }
        return nodes
      }
      return undefined
    },
  },
]

const CELL_SCHEMA = compileSchema(
  defineSchema({
    styles: [
      {name: 'normal'},
      {name: 'h1'},
      {name: 'h2'},
      {name: 'h3'},
      {name: 'h4'},
      {name: 'blockquote'},
    ],
    lists: [{name: 'bullet'}, {name: 'number'}],
    decorators: [
      {name: 'strong'},
      {name: 'em'},
      {name: 'underline'},
      {name: 'code'},
    ],
    annotations: [
      {
        name: 'link',
        fields: [{name: 'href', type: 'string'}],
      },
    ],
    blockObjects: [],
    inlineObjects: [],
  }),
)

const BODY_SCHEMA = compileSchema(
  defineSchema({
    styles: [
      {name: 'normal'},
      {name: 'h1'},
      {name: 'h2'},
      {name: 'h3'},
      {name: 'h4'},
      {name: 'blockquote'},
    ],
    lists: [{name: 'bullet'}, {name: 'number'}],
    decorators: [
      {name: 'strong'},
      {name: 'em'},
      {name: 'underline'},
      {name: 'code'},
    ],
    annotations: [
      {
        name: 'link',
        fields: [{name: 'href', type: 'string'}],
      },
    ],
    blockObjects: [{name: 'richTableBlock'}],
    inlineObjects: [],
  }),
)

export function createKeyGenerator(): () => string {
  let counter = 0
  return () => {
    counter += 1
    const raw =
      typeof globalThis.crypto?.randomUUID === 'function'
        ? globalThis.crypto.randomUUID().replace(/-/g, '').slice(0, 10)
        : Math.random().toString(36).slice(2, 12)
    return `${raw}${counter.toString(36)}`
  }
}

export function containsHtmlTable(html: string): boolean {
  return /<(?:table|tr)(?:\s|>)/i.test(html)
}

function normalizeClipboardTableHtml(html: string): string {
  if (/<table(?:\s|>)/i.test(html)) {
    return html
  }
  if (/<tr(?:\s|>)/i.test(html)) {
    return `<table>${html}</table>`
  }
  return html
}

function isDomElement(node: Node | null | undefined): node is Element {
  return Boolean(node && node.nodeType === 1)
}

function getTagName(el: Element): string {
  return (el.tagName || el.nodeName || '').toLowerCase()
}

function normalizeText(value: string): string {
  return value.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim()
}

function isBlankPortableTextBlock(block: TypedObject | PortableTextBlock): boolean {
  if (block._type !== 'block') return false
  const children = (block as PortableTextBlock).children
  if (!Array.isArray(children) || children.length === 0) return true
  return children.every(
    (child) =>
      child._type === 'span' &&
      typeof (child as PortableTextSpan).text === 'string' &&
      (child as PortableTextSpan).text.trim() === '',
  )
}

function createEmptyTextBlock(keyGen: () => string): PortableTextBlock {
  return {
    _type: 'block',
    _key: keyGen(),
    style: 'normal',
    markDefs: [],
    children: [
      {
        _type: 'span',
        _key: keyGen(),
        text: '',
        marks: [],
      },
    ],
  }
}

function createEmptyRichTableCell(keyGen: () => string): RichTableCell {
  return {
    _type: 'richTableCell',
    _key: keyGen(),
    content: [createEmptyTextBlock(keyGen)],
  }
}

function normalizeSpanKeysAndMarks(
  blocks: PortableTextBlock[],
  keyGen: () => string,
  forceStrong: boolean,
): PortableTextBlock[] {
  return blocks
    .filter((block) => block && block._type === 'block')
    .map((block) => {
      const markDefs = Array.isArray(block.markDefs) ? block.markDefs : []
      const rawChildren = Array.isArray(block.children) ? block.children : []
      const children = rawChildren.map((child) => {
        if (child._type !== 'span') {
          return {
            ...child,
            _key: child._key || keyGen(),
          }
        }

        const span = child as PortableTextSpan
        const marks = Array.isArray(span.marks) ? [...span.marks] : []
        if (forceStrong && span.text.trim().length > 0 && !marks.includes('strong')) {
          marks.push('strong')
        }

        return {
          ...span,
          _key: span._key || keyGen(),
          text: typeof span.text === 'string' ? span.text : '',
          marks,
        }
      })

      if (children.length === 0) {
        children.push({
          _type: 'span',
          _key: keyGen(),
          text: '',
          marks: [],
        })
      }

      return {
        ...block,
        _type: 'block',
        _key: block._key || keyGen(),
        style: block.style || 'normal',
        markDefs,
        children,
      }
    })
}

function sanitizeNestedTablesToBlocks(cellEl: Element): string {
  const clone = cellEl.cloneNode(true) as Element
  const nestedTables = Array.from(clone.querySelectorAll('table'))
  for (const nested of nestedTables) {
    const replacement = clone.ownerDocument?.createElement('p')
    if (replacement) {
      replacement.textContent = normalizeText(nested.textContent || '')
      nested.parentNode?.replaceChild(replacement, nested)
    }
  }
  return clone.innerHTML
}

function convertCellToRichTableCell(
  cellEl: Element,
  isBodyHeaderCell: boolean,
  keyGen: () => string,
  parseHtml?: ParseHtmlFn,
): RichTableCell {
  const styleAttr = cellEl.getAttribute('style') || ''
  const hasBoldStyle = /font-weight\s*:\s*(bold|[6-9]\d{2})/i.test(styleAttr)
  const cellHtml = sanitizeNestedTablesToBlocks(cellEl)

  let blocks: PortableTextBlock[] = []
  if (cellHtml.trim().length > 0) {
    try {
      const converted = htmlToPortableText(cellHtml, {
        schema: CELL_SCHEMA,
        keyGenerator: keyGen,
        rules: STYLE_MARK_RULES,
        ...(parseHtml ? {parseHtml} : {}),
      })
      blocks = normalizeSpanKeysAndMarks(
        converted as unknown as PortableTextBlock[],
        keyGen,
        isBodyHeaderCell || hasBoldStyle,
      )
      const nonBlank = blocks.filter((block) => !isBlankPortableTextBlock(block))
      blocks = nonBlank.length > 0 ? nonBlank : [createEmptyTextBlock(keyGen)]
    } catch {
      const fallbackText = normalizeText(cellEl.textContent || '')
      blocks = [
        {
          _type: 'block',
          _key: keyGen(),
          style: 'normal',
          markDefs: [],
          children: [
            {
              _type: 'span',
              _key: keyGen(),
              text: fallbackText,
              marks: isBodyHeaderCell && fallbackText ? ['strong'] : [],
            },
          ],
        },
      ]
    }
  }

  if (blocks.length === 0) {
    blocks = [createEmptyTextBlock(keyGen)]
  }

  return {
    _type: 'richTableCell',
    _key: keyGen(),
    content: blocks,
  }
}

interface RawTableRow {
  section: 'thead' | 'tbody' | 'tfoot'
  cells: Array<{el: Element; tag: string; colspan: number; rowspan: number}>
}

interface PlacedGridCell {
  el: Element
  isTh: boolean
}

interface GridRow {
  section: 'thead' | 'tbody' | 'tfoot'
  cells: Array<PlacedGridCell | null>
}

function collectDirectTableRows(tableEl: Element): RawTableRow[] {
  const theadRows: RawTableRow[] = []
  const bodyRows: RawTableRow[] = []
  const tfootRows: RawTableRow[] = []

  const extractRow = (
    trEl: Element,
    section: RawTableRow['section'],
  ): RawTableRow | null => {
    const cellElements = Array.from(trEl.children).filter((child) => {
      const tag = getTagName(child)
      return tag === 'td' || tag === 'th'
    })
    if (cellElements.length === 0) return null

    const cells = cellElements.map((cellEl) => {
      const parsedColspan = Number.parseInt(cellEl.getAttribute('colspan') || '1', 10)
      const parsedRowspan = Number.parseInt(cellEl.getAttribute('rowspan') || '1', 10)
      return {
        el: cellEl,
        tag: getTagName(cellEl),
        colspan: Number.isFinite(parsedColspan) && parsedColspan > 0 ? Math.min(parsedColspan, 64) : 1,
        rowspan: Number.isFinite(parsedRowspan) && parsedRowspan > 0 ? Math.min(parsedRowspan, 256) : 1,
      }
    })

    return {section, cells}
  }

  for (const child of Array.from(tableEl.children)) {
    const tag = getTagName(child)
    if (tag === 'thead' || tag === 'tbody' || tag === 'tfoot') {
      const bucket = tag === 'thead' ? theadRows : tag === 'tfoot' ? tfootRows : bodyRows
      for (const rowChild of Array.from(child.children)) {
        if (getTagName(rowChild) === 'tr') {
          const row = extractRow(rowChild, tag)
          if (row) bucket.push(row)
        }
      }
    } else if (tag === 'tr') {
      const row = extractRow(child, 'tbody')
      if (row) bodyRows.push(row)
    }
  }

  return [...theadRows, ...bodyRows, ...tfootRows]
}

function buildNormalizedGrid(rawRows: RawTableRow[]): {
  gridRows: GridRow[]
  columnCount: number
} {
  const grid: Array<Array<PlacedGridCell | undefined>> = []
  const sections: Array<RawTableRow['section']> = []
  let maxCols = 0

  for (let rowIndex = 0; rowIndex < rawRows.length; rowIndex++) {
    const rawRow = rawRows[rowIndex]
    sections[rowIndex] = rawRow.section
    if (!grid[rowIndex]) grid[rowIndex] = []

    let colIndex = 0
    for (const cell of rawRow.cells) {
      while (grid[rowIndex][colIndex] !== undefined) {
        colIndex += 1
      }

      const rowSpanLimit = Math.min(cell.rowspan, rawRows.length - rowIndex)
      for (let rOffset = 0; rOffset < rowSpanLimit; rOffset++) {
        const targetRow = rowIndex + rOffset
        if (!grid[targetRow]) grid[targetRow] = []
        for (let cOffset = 0; cOffset < cell.colspan; cOffset++) {
          const targetCol = colIndex + cOffset
          grid[targetRow][targetCol] =
            rOffset === 0 && cOffset === 0
              ? {el: cell.el, isTh: cell.tag === 'th'}
              : {el: null as unknown as Element, isTh: false}
        }
      }

      maxCols = Math.max(maxCols, colIndex + cell.colspan)
      colIndex += cell.colspan
    }
  }

  const columnCount = Math.max(1, maxCols)
  const gridRows: GridRow[] = grid.map((row, idx) => {
    const cells: Array<PlacedGridCell | null> = []
    for (let c = 0; c < columnCount; c++) {
      const slot = row[c]
      if (!slot || !slot.el) {
        cells.push(null)
      } else {
        cells.push(slot)
      }
    }
    return {
      section: sections[idx] || 'tbody',
      cells,
    }
  })

  return {gridRows, columnCount}
}

export function convertTableElementToRichTableBlock(
  tableEl: Element,
  keyGen: () => string = createKeyGenerator(),
  parseHtml?: ParseHtmlFn,
): RichTableBlockValue {
  const rawRows = collectDirectTableRows(tableEl)

  if (rawRows.length === 0) {
    return {
      _type: 'richTableBlock',
      _key: keyGen(),
      hasColumnTitles: false,
      hasRowTitles: false,
      columnHeaders: [
        {
          _type: 'columnHeader',
          _key: keyGen(),
          cellIndex: 0,
        },
      ],
      rows: [
        {
          _type: 'row',
          _key: keyGen(),
          cells: [createEmptyRichTableCell(keyGen)],
        },
      ],
    }
  }

  const {gridRows, columnCount} = buildNormalizedGrid(rawRows)
  const theadIndices = gridRows
    .map((row, idx) => (row.section === 'thead' ? idx : -1))
    .filter((idx) => idx !== -1)

  let headerRowIndex = -1
  if (theadIndices.length > 0) {
    headerRowIndex = theadIndices[theadIndices.length - 1]
  } else if (gridRows.length > 0) {
    const firstRowCells = gridRows[0].cells
    const occupiedCells = firstRowCells.filter((cell): cell is PlacedGridCell => cell !== null)
    if (occupiedCells.length > 0 && occupiedCells.every((cell) => cell.isTh)) {
      headerRowIndex = 0
    }
  }

  const hasColumnTitles = headerRowIndex !== -1
  const columnHeaders: RichTableColumnHeader[] = Array.from(
    {length: columnCount},
    (_, cellIndex) => {
      if (!hasColumnTitles) {
        return {
          _type: 'columnHeader',
          _key: keyGen(),
          cellIndex,
        }
      }
      const headerCell = gridRows[headerRowIndex]?.cells[cellIndex]
      const title = headerCell ? normalizeText(headerCell.el.textContent || '') : ''
      return {
        _type: 'columnHeader',
        _key: keyGen(),
        cellIndex,
        ...(title ? {title} : {}),
      }
    },
  )

  const bodyGridRows = gridRows.filter((_, idx) => idx !== headerRowIndex)
  const rows: RichTableRow[] =
    bodyGridRows.length > 0
      ? bodyGridRows.map((gridRow) => ({
          _type: 'row',
          _key: keyGen(),
          cells: gridRow.cells.map((cell) =>
            cell
              ? convertCellToRichTableCell(cell.el, cell.isTh, keyGen, parseHtml)
              : createEmptyRichTableCell(keyGen),
          ),
        }))
      : [
          {
            _type: 'row',
            _key: keyGen(),
            cells: Array.from({length: columnCount}, () => createEmptyRichTableCell(keyGen)),
          },
        ]

  return {
    _type: 'richTableBlock',
    _key: keyGen(),
    // Keep hasRowTitles false for pasted HTML tables so columnHeaders remain aligned with cells[0..N-1].
    hasColumnTitles,
    hasRowTitles: false,
    columnHeaders,
    rows,
  }
}

export function parseHtmlClipboardToBlocks(
  html: string,
  options: ParseHtmlClipboardOptions = {},
): TypedObject[] {
  if (!html || !containsHtmlTable(html)) {
    return []
  }

  const keyGen = options.keyGenerator ?? createKeyGenerator()
  const parseHtml = options.parseHtml

  const tableRule: DeserializerRule = {
    deserialize(el, _next, createBlock) {
      if (isDomElement(el) && getTagName(el) === 'table') {
        const tableBlock = convertTableElementToRichTableBlock(el, keyGen, parseHtml)
        return createBlock(tableBlock as unknown as {_type: string; [key: string]: unknown}) as unknown as TypedObject
      }
      return undefined
    },
  }

  const normalizedHtml = normalizeClipboardTableHtml(html)
  const blocks = htmlToPortableText(normalizedHtml, {
    schema: BODY_SCHEMA,
    keyGenerator: keyGen,
    rules: [...STYLE_MARK_RULES, tableRule],
    ...(parseHtml ? {parseHtml} : {}),
  }) as unknown as TypedObject[]

  const hasRichTable = blocks.some((block) => block._type === 'richTableBlock')
  if (!hasRichTable) {
    return blocks
  }

  return blocks.filter(
    (block) => block._type === 'richTableBlock' || !isBlankPortableTextBlock(block),
  )
}
