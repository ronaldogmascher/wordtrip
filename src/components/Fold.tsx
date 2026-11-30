import type { ReactNode } from 'react'

/**
 * A card that folds away to its title. `open` only sets how it starts: leaving the screen and
 * coming back shows it that way again.
 */
export default function Fold({ title, children, open = false, className = '' }: { title: ReactNode; children: ReactNode; open?: boolean; className?: string }) {
  return (
    <details className={`card settings-block ${className}`} open={open}>
      <summary><h2>{title}</h2></summary>
      {children}
    </details>
  )
}
