import type { ButtonHTMLAttributes } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
type ButtonSize    = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:   ButtonVariant
  size?:      ButtonSize
  isLoading?: boolean
}

const variantMap: Record<ButtonVariant, string> = {
  primary:   'ep-btn ep-btn-gold',
  secondary: 'ep-btn ep-btn-ghost',
  ghost:     'ep-btn ep-btn-ghost',
  danger:    'ep-btn ep-btn-danger',
}

const sizeMap: Record<ButtonSize, string> = {
  sm: 'text-xs px-3 py-1.5',
  md: '',           // ep-btn já define os defaults
  lg: 'text-base px-6 py-3',
}

export function Button({
  variant   = 'primary',
  size      = 'md',
  isLoading = false,
  className = '',
  disabled,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`${variantMap[variant]} ${sizeMap[size]} ${className}`.trim()}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && (
        <svg
          className="mr-1.5 h-4 w-4 animate-spin"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      )}
      {children}
    </button>
  )
}
