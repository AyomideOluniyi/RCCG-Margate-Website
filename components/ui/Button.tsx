import Link from 'next/link'
import { ReactNode } from 'react'

type Variant = 'primary' | 'outline' | 'gold'

interface ButtonProps {
  href?: string
  onClick?: () => void
  variant?: Variant
  children: ReactNode
  className?: string
  type?: 'button' | 'submit'
  disabled?: boolean
}

const styles: Record<Variant, string> = {
  primary: 'bg-[#006B35] hover:bg-[#008547] text-white',
  outline: 'border-2 border-white text-white hover:bg-white hover:text-[#006B35]',
  gold: 'bg-[#CC0000] hover:bg-[#E03333] text-[#006B35]',
}

export function Button({ href, onClick, variant = 'primary', children, className = '', type = 'button', disabled }: ButtonProps) {
  const base = `inline-flex items-center justify-center gap-2 font-semibold px-7 py-3 rounded-full text-sm transition-all duration-200 ${styles[variant]} ${className}`

  if (href) {
    return <Link href={href} className={base}>{children}</Link>
  }
  return (
    <button type={type} onClick={onClick} className={base} disabled={disabled}>
      {children}
    </button>
  )
}
