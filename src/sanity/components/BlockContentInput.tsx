'use client'

import {useCallback} from 'react'
import type {OnPasteFn, PortableTextInputProps} from 'sanity'
import {
  containsHtmlTable,
  parseHtmlClipboardToBlocks,
} from '../lib/htmlTableToPortableText'

/**
 * Custom Portable Text input wrapper for `blockContent` that intercepts
 * HTML clipboard pastes containing `<table>` elements and converts them into
 * native `richTableBlock` nodes while preserving Sanity's default paste
 * handling for all other content.
 */
export function BlockContentInput(props: PortableTextInputProps) {
  const {onPaste: upstreamOnPaste, renderDefault} = props

  const handlePaste: OnPasteFn = useCallback(
    (data) => {
      const html = data.event.clipboardData?.getData('text/html') || ''

      if (containsHtmlTable(html)) {
        try {
          const blocks = parseHtmlClipboardToBlocks(html)
          if (blocks.length > 0) {
            return {
              insert: blocks,
              path: data.path,
            }
          }
        } catch (err) {
          console.error('[BlockContentInput] Failed to parse pasted HTML table:', err)
        }
      }

      if (upstreamOnPaste) {
        return upstreamOnPaste(data)
      }

      return undefined
    },
    [upstreamOnPaste],
  )

  return renderDefault({
    ...props,
    onPaste: handlePaste,
  } as PortableTextInputProps)
}

