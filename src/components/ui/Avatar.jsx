import { cn } from '../../lib/utils'
import { getInitials } from '../../lib/utils'

const sizeClasses = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-12 w-12 text-base',
  xl: 'h-16 w-16 text-lg',
}

export default function Avatar({
  src,
  name,
  size = 'md',
  className = '',
}) {
  const initials = getInitials(name)

  if (src) {
    return (
      <img
        src={src}
        alt={name || 'Avatar'}
        className={cn(
          'rounded-full object-cover ring-2 ring-white dark:ring-surface-800',
          sizeClasses[size],
          className
        )}
      />
    )
  }

  return (
    <div
      className={cn(
        'rounded-full flex items-center justify-center font-semibold',
        'bg-gradient-to-br from-primary-500 to-accent-500 text-white',
        'ring-2 ring-white dark:ring-surface-800',
        sizeClasses[size],
        className
      )}
    >
      {initials}
    </div>
  )
}
