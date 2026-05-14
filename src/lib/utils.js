/**
 * Validates if an email belongs to PDEU domain
 */
export function isPDEUEmail(email) {
  return email?.toLowerCase().endsWith('@pdeu.ac.in')
}

/**
 * Format a date string to a readable format
 */
export function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

/**
 * Get initials from a name
 */
export function getInitials(name) {
  if (!name) return '?'
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

/**
 * Classname merge utility
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}
