import type { ButtonHTMLAttributes, ReactNode } from 'react'

/**
 * Bildschirmfüllendes Layout, mobile-first und mittig.
 * Sorgt für sichere Ränder (Notch) und verhindert horizontales Scrollen.
 */
export function Screen({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div className="min-h-full w-full bg-gradient-to-b from-slate-900 to-slate-950 text-slate-50">
      <div
        className={
          'mx-auto flex min-h-[100dvh] w-full max-w-md flex-col px-5 py-6 ' +
          '[padding-top:max(1.5rem,env(safe-area-inset-top))] ' +
          '[padding-bottom:max(1.5rem,env(safe-area-inset-bottom))] ' +
          className
        }
      >
        {children}
      </div>
    </div>
  )
}

type ButtonVariant = 'primary' | 'secondary' | 'ghost'

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-indigo-500 text-white hover:bg-indigo-400 active:bg-indigo-600 ' +
    'disabled:bg-slate-700 disabled:text-slate-400',
  secondary:
    'bg-slate-700 text-slate-50 hover:bg-slate-600 active:bg-slate-800 ' +
    'disabled:bg-slate-800 disabled:text-slate-500',
  ghost: 'bg-transparent text-slate-300 hover:text-white active:text-slate-200',
}

/** Großer, gut tippbarer Button (mind. 56px hoch). */
export function Button({
  children,
  variant = 'primary',
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant }) {
  return (
    <button
      className={
        'w-full select-none rounded-2xl px-6 py-4 text-lg font-semibold ' +
        'min-h-14 transition-colors duration-100 ' +
        'focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-400/40 ' +
        'disabled:cursor-not-allowed ' +
        VARIANT_CLASSES[variant] +
        ' ' +
        className
      }
      {...props}
    >
      {children}
    </button>
  )
}

/** Kleine Kopfzeile mit App-Name und optionalem Punktestand. */
export function Header({ score }: { score?: { correct: number; played: number } }) {
  return (
    <header className="mb-6 flex items-center justify-between">
      <span className="text-sm font-bold tracking-wide text-indigo-300">
        PASS&nbsp;THE&nbsp;WORD
      </span>
      {score && score.played > 0 && (
        <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-medium text-slate-300">
          Richtig: {score.correct}/{score.played}
        </span>
      )}
    </header>
  )
}
