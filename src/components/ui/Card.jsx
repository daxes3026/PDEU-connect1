import { cn } from '../../lib/utils'

export default function Card({
  children,
  className = '',
  hover = true,
  glass = false,
  padding = true,
  ...props
}) {
  return (
    <div
      className={cn(
        'rounded-2xl border transition-all duration-300',
        glass
          ? 'glass'
          : 'bg-white border-surface-200 dark:bg-surface-800 dark:border-surface-700',
        hover && 'hover:shadow-lg hover:shadow-surface-200/50 dark:hover:shadow-surface-900/50 hover:-translate-y-0.5',
        padding && 'p-6',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
