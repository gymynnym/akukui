import type { styleSchema } from '../../registry/contract.ts'

declare const __AKUKUI_STYLES__: ReturnType<typeof styleSchema.parse>[]

export const styles = __AKUKUI_STYLES__

export function supportedStyles(component: string) {
  return styles.filter((style) => style.components.includes(component))
}
