interface LegacyCopyDocument {
  execCommand?: (commandId: 'copy') => boolean
}

export async function copyTextToClipboard(text: string, container?: HTMLElement | null): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // Fall back to execCommand when Clipboard API is unavailable or blocked.
    }
  }

  if (typeof document === 'undefined') return false

  const active = document.activeElement instanceof HTMLElement ? document.activeElement : null
  const host = container ?? document.body
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.readOnly = true
  textarea.setAttribute('aria-hidden', 'true')
  textarea.style.position = 'fixed'
  textarea.style.inset = '0'
  textarea.style.width = '1px'
  textarea.style.height = '1px'
  textarea.style.padding = '0'
  textarea.style.border = '0'
  textarea.style.opacity = '0'
  textarea.style.pointerEvents = 'none'

  host.appendChild(textarea)
  try {
    textarea.focus({ preventScroll: true })
    textarea.select()
    textarea.setSelectionRange(0, text.length)
    const legacyDocument: LegacyCopyDocument = document
    return typeof legacyDocument.execCommand === 'function' ? legacyDocument.execCommand('copy') : false
  } catch {
    return false
  } finally {
    textarea.remove()
    active?.focus({ preventScroll: true })
  }
}
