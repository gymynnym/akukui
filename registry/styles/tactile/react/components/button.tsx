'use client'

import { Button as ButtonPrimitive } from '@base-ui/react/button'

export type ButtonVariant = 'default' | 'outline' | 'secondary' | 'ghost' | 'destructive' | 'success' | 'link'

export type ButtonSize = 'xs' | 'sm' | 'default' | 'lg' | 'icon' | 'icon-xs' | 'icon-sm' | 'icon-lg'

export type ButtonProps = ButtonPrimitive.Props & {
  variant?: ButtonVariant
  size?: ButtonSize
}

const base =
  'group/button inline-flex shrink-0 cursor-pointer items-center justify-center rounded-[var(--aku-radius-md)] border bg-clip-padding font-medium whitespace-nowrap outline-none select-none touch-manipulation focus-visible:border-[var(--aku-ring)] focus-visible:ring-3 focus-visible:ring-[color-mix(in_oklab,var(--aku-ring)_50%,transparent)] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-[var(--aku-destructive)] aria-invalid:ring-3 aria-invalid:ring-[var(--aku-invalid-ring)] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*="size-"])]:size-4'

const tactileMotion =
  '[transition:scale_280ms_var(--aku-press-spring),translate_280ms_var(--aku-press-spring),box-shadow_200ms_var(--aku-ease-out),filter_200ms_var(--aku-ease-out),background-color_150ms_ease,border-color_150ms_ease,color_150ms_ease,opacity_150ms_ease] motion-safe:[&:active:is(:not([aria-haspopup]),[aria-haspopup=dialog])]:scale-[var(--aku-press-scale)] motion-safe:[&:active:is(:not([aria-haspopup]),[aria-haspopup=dialog])]:translate-y-px [&:active:is(:not([aria-haspopup]),[aria-haspopup=dialog])]:brightness-[var(--aku-press-brightness)] [&:active:is(:not([aria-haspopup]),[aria-haspopup=dialog])]:duration-[80ms] [&:active:is(:not([aria-haspopup]),[aria-haspopup=dialog])]:ease-[var(--aku-ease-out)] [&:active:is(:not([aria-haspopup]),[aria-haspopup=dialog])]:shadow-[inset_0_1px_3px_rgb(0_0_0/0.2),inset_0_0_0_transparent,0_0_0_transparent] motion-reduce:transition-none'

const neutral =
  '[background-image:linear-gradient(to_bottom,transparent_35%,var(--aku-button-shade))] shadow-[inset_0_1px_0_var(--aku-button-highlight),inset_0_-2px_0_var(--aku-button-shade),0_1px_2px_var(--aku-button-drop)]'

const tinted =
  '[background-image:linear-gradient(to_bottom,transparent_45%,var(--aku-button-shade))] shadow-[inset_0_1px_0_color-mix(in_oklab,var(--aku-button-highlight)_50%,transparent),inset_0_-2px_0_var(--aku-button-shade),0_1px_2px_var(--aku-button-drop)]'

const variants: Record<ButtonVariant, string> = {
  default: `${tactileMotion} border-[color-mix(in_oklab,var(--aku-primary)_78%,black)] bg-[var(--aku-primary)] text-[var(--aku-primary-foreground)] [background-image:radial-gradient(120%_70%_at_50%_0%,color-mix(in_oklab,var(--aku-primary-foreground)_22%,transparent),transparent_70%),linear-gradient(to_bottom,transparent_55%,rgb(0_0_0/0.06))] shadow-[inset_0_1px_0_color-mix(in_oklab,var(--aku-primary-foreground)_30%,transparent),inset_0_-1px_1px_rgb(0_0_0/0.14),0_1px_2px_color-mix(in_oklab,var(--aku-primary)_35%,transparent)] hover:bg-[color-mix(in_oklab,var(--aku-primary)_80%,transparent)]`,
  outline: `${tactileMotion} border-[color-mix(in_oklab,var(--aku-border),var(--aku-foreground)_6%)] bg-[var(--aku-outline-bg)] text-[var(--aku-foreground)] ${neutral} hover:bg-[var(--aku-outline-hover)] aria-expanded:bg-[var(--aku-muted)]`,
  secondary: `${tactileMotion} border-[color-mix(in_oklab,var(--aku-border),var(--aku-foreground)_6%)] bg-[var(--aku-secondary)] text-[var(--aku-secondary-foreground)] ${neutral} hover:bg-[color-mix(in_oklch,var(--aku-secondary),var(--aku-foreground)_5%)]`,
  ghost:
    'bg-transparent border-transparent text-[var(--aku-foreground)] [transition:scale_120ms_var(--aku-ease-out),translate_120ms_var(--aku-ease-out),box-shadow_120ms_var(--aku-ease-out),background-color_150ms_ease,border-color_150ms_ease,color_150ms_ease,opacity_150ms_ease] hover:bg-[var(--aku-ghost-hover)] aria-expanded:bg-[var(--aku-muted)] motion-safe:[&:active:is(:not([aria-haspopup]),[aria-haspopup=dialog])]:scale-[var(--aku-ghost-press-scale)] motion-safe:[&:active:is(:not([aria-haspopup]),[aria-haspopup=dialog])]:translate-y-px [&:active:is(:not([aria-haspopup]),[aria-haspopup=dialog])]:duration-[60ms] [&:is(:active:is(:not([aria-haspopup]),[aria-haspopup=dialog]),[aria-pressed=true],[aria-expanded=true]:not([data-panel-open]),[data-active]:not([data-active=false]),[data-popup-open]:not([data-slot=tooltip-trigger]))]:border-[color-mix(in_oklab,var(--aku-border),var(--aku-foreground)_6%)] [&:is(:active:is(:not([aria-haspopup]),[aria-haspopup=dialog]),[aria-pressed=true],[aria-expanded=true]:not([data-panel-open]),[data-active]:not([data-active=false]),[data-popup-open]:not([data-slot=tooltip-trigger]))]:[background-image:linear-gradient(to_bottom,var(--aku-button-shade),transparent_70%)] [&:is(:active:is(:not([aria-haspopup]),[aria-haspopup=dialog]),[aria-pressed=true],[aria-expanded=true]:not([data-panel-open]),[data-active]:not([data-active=false]),[data-popup-open]:not([data-slot=tooltip-trigger]))]:shadow-[inset_0_1px_2px_var(--aku-press-well),inset_0_-1px_0_var(--aku-button-highlight)] motion-reduce:transition-none',
  destructive: `${tactileMotion} border-[color-mix(in_oklab,var(--aku-destructive)_28%,transparent)] bg-[light-dark(var(--aku-destructive-10),var(--aku-destructive-20))] text-[var(--aku-destructive)] ${tinted} hover:bg-[light-dark(var(--aku-destructive-20),var(--aku-destructive-30))] focus-visible:ring-[var(--aku-invalid-ring)]`,
  success: `${tactileMotion} border-[color-mix(in_oklab,var(--aku-success)_28%,transparent)] bg-[light-dark(var(--aku-success-10),var(--aku-success-20))] text-[var(--aku-success)] ${tinted} hover:bg-[light-dark(var(--aku-success-20),var(--aku-success-30))] focus-visible:ring-[light-dark(var(--aku-success-20),var(--aku-success-40))]`,
  link: 'bg-transparent border-transparent text-[var(--aku-primary)] underline-offset-4 hover:underline',
}

const sizes: Record<ButtonSize, string> = {
  xs: 'h-6 gap-1 px-2 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 text-[0.8125rem]/[1.125rem] [&_svg:not([class*="size-"])]:size-3',
  sm: 'h-8 gap-1 px-2.5 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 text-sm',
  default: 'h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 text-sm',
  lg: 'h-10 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 text-sm',
  icon: 'size-9',
  'icon-xs': 'size-6 [&_svg:not([class*="size-"])]:size-3',
  'icon-sm': 'size-8',
  'icon-lg': 'size-10',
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
      data-akukui="tactile"
      data-slot="button"
      data-variant={variant}
      data-size={size}
    >
      {children}
    </ButtonPrimitive>
  )
}
