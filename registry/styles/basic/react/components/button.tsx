'use client'

import { Button as ButtonPrimitive } from '@base-ui/react/button'

export type ButtonVariant = 'default' | 'outline' | 'secondary' | 'ghost' | 'destructive' | 'success' | 'link'
export type ButtonSize = 'xs' | 'sm' | 'default' | 'lg' | 'icon' | 'icon-xs' | 'icon-sm' | 'icon-lg'
export type ButtonProps = ButtonPrimitive.Props & {
  variant?: ButtonVariant
  size?: ButtonSize
}

const base =
  'inline-flex box-border items-center justify-center gap-[calc(2*var(--aku-space))] max-w-full wrap-anywhere font-[family-name:var(--aku-sans)] font-medium leading-[1.4] border [box-shadow:var(--aku-shadow)] cursor-pointer touch-manipulation transition-[background-color] duration-150 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-[var(--aku-ring)] focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:[box-shadow:none] disabled:bg-[var(--aku-muted)] disabled:text-[var(--aku-muted-foreground)] disabled:border-transparent'

const variants: Record<ButtonVariant, string> = {
  default:
    'border-transparent bg-[var(--aku-primary)] text-[var(--aku-primary-foreground)] [@media(hover:hover)_and_(pointer:fine)]:enabled:hover:bg-[color-mix(in_srgb,var(--aku-primary)_90%,var(--aku-background))]',
  outline:
    'border-[var(--aku-border)] bg-[var(--aku-background)] text-[var(--aku-foreground)] [@media(hover:hover)_and_(pointer:fine)]:enabled:hover:bg-[color-mix(in_srgb,var(--aku-foreground)_7%,var(--aku-background))]',
  secondary:
    'border-transparent bg-[var(--aku-muted)] text-[var(--aku-foreground)] [@media(hover:hover)_and_(pointer:fine)]:enabled:hover:bg-[color-mix(in_srgb,var(--aku-foreground)_7%,var(--aku-muted))]',
  ghost:
    'border-transparent bg-transparent text-[var(--aku-foreground)] underline-offset-4 [@media(hover:hover)_and_(pointer:fine)]:enabled:hover:bg-[color-mix(in_srgb,var(--aku-foreground)_7%,var(--aku-background))]',
  destructive:
    'border-transparent bg-[var(--aku-destructive)] text-[var(--aku-destructive-foreground)] [@media(hover:hover)_and_(pointer:fine)]:enabled:hover:bg-[color-mix(in_srgb,var(--aku-destructive)_90%,var(--aku-background))]',
  success:
    'border-transparent bg-[var(--aku-success)] text-[var(--aku-success-foreground)] [@media(hover:hover)_and_(pointer:fine)]:enabled:hover:bg-[color-mix(in_srgb,var(--aku-success)_90%,var(--aku-background))]',
  link: 'border-transparent bg-transparent text-[var(--aku-foreground)] underline-offset-4 [@media(hover:hover)_and_(pointer:fine)]:enabled:hover:bg-transparent [@media(hover:hover)_and_(pointer:fine)]:enabled:hover:underline',
}

const sizes: Record<ButtonSize, string> = {
  xs: 'min-h-[1.625rem] py-[var(--aku-space)] px-2 rounded-[var(--aku-radius-sm)] text-[0.75rem]',
  sm: 'min-h-[calc(8*var(--aku-space))] py-[var(--aku-space)] px-[calc(3*var(--aku-space))] rounded-[var(--aku-radius-lg)] text-[0.8125rem]',
  default:
    'min-h-[calc(10*var(--aku-space))] py-[var(--aku-space)] px-[calc(4*var(--aku-space))] rounded-[var(--aku-radius-lg)] text-[0.875rem]',
  lg: 'min-h-[calc(12*var(--aku-space))] py-[var(--aku-space)] px-[calc(6*var(--aku-space))] rounded-[var(--aku-radius-lg)] text-[length:var(--aku-body)]',
  icon: 'size-10 min-h-10 p-0 rounded-[var(--aku-radius-lg)] text-[0.875rem] [&>svg]:size-[45%]',
  'icon-xs':
    'size-[1.625rem] min-h-[1.625rem] p-0 rounded-[var(--aku-radius-sm)] text-[0.875rem] [&>svg]:size-[45%]',
  'icon-sm': 'size-8 min-h-8 p-0 rounded-[var(--aku-radius-lg)] text-[0.875rem] [&>svg]:size-[45%]',
  'icon-lg': 'size-12 min-h-12 p-0 rounded-[var(--aku-radius-lg)] text-[0.875rem] [&>svg]:size-[45%]',
}

export function Button({
  type = 'button',
  variant = 'default',
  size = 'default',
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${sizes[size]}`
  const resolved =
    typeof className === 'function'
      ? (state: ButtonPrimitive.State) => [classes, className(state)].filter(Boolean).join(' ')
      : [classes, className].filter(Boolean).join(' ')

  return (
    <ButtonPrimitive
      {...props}
      type={type}
      className={resolved}
      data-akukui="basic"
      data-slot="button"
      data-variant={variant}
      data-size={size}
    >
      {children}
    </ButtonPrimitive>
  )
}
