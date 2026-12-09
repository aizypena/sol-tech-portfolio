import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib/cn';
type Variant = 'primary' | 'secondary' | 'ghost'; type Size = 'sm' | 'md' | 'lg';
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> { children: ReactNode; variant?: Variant; size?: Size; }
const variants: Record<Variant, string> = { primary: 'bg-accent-500 text-surface-950 hover:bg-mint', secondary: 'border border-white/20 bg-white/[.03] text-[#f4f2ea] hover:border-white/50 hover:bg-white/[.07]', ghost: 'text-[#c5c6c0] hover:text-white' };
const sizes: Record<Size, string> = { sm: 'h-9 px-3 text-sm', md: 'h-11 px-5 text-sm', lg: 'h-13 px-6 text-sm sm:px-7' };
export function Button({ children, variant = 'primary', size = 'md', className, ...rest }: ButtonProps) { return <button className={cn('inline-flex items-center justify-center gap-2 rounded-full font-bold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mint disabled:opacity-50', variants[variant], sizes[size], className)} {...rest}>{children}</button>; }
