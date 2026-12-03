import { useEffect } from 'react'

/** Paragraphs at least this long (about three lines on a phone) are justified. */
export const LONG_TEXT = 160

/**
 * Marks long paragraphs and list items with data-long, so only they are justified: justifying a
 * short text spreads its few words across the line. Runs again whenever the page changes.
 */
export function useLongText() {
  useEffect(() => {
    let frame = 0
    const mark = () => {
      frame = 0
      document.querySelectorAll<HTMLElement>('.screen p, .screen li').forEach((el) => {
        const long = (el.textContent ?? '').length >= LONG_TEXT
        if (long !== el.hasAttribute('data-long')) el.toggleAttribute('data-long', long)
      })
    }
    const observer = new MutationObserver(() => { if (!frame) frame = requestAnimationFrame(mark) })
    observer.observe(document.body, { childList: true, subtree: true, characterData: true })
    mark()
    return () => { observer.disconnect(); if (frame) cancelAnimationFrame(frame) }
  }, [])
}
