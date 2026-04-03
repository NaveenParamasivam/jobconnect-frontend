import { useRef } from 'react'
import clsx from 'clsx'

export function Button({ children, variant = 'primary', size = 'md', loading, className, onClick, ...props }) {
  const ref = useRef(null)

  const handleClick = (e) => {
    // Ripple
    const btn = ref.current
    if (btn) {
      const rect = btn.getBoundingClientRect()
      const ripple = document.createElement('span')
      const size = Math.max(rect.width, rect.height) * 1.5
      ripple.className = 'ripple'
      ripple.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - rect.left - size/2}px;top:${e.clientY - rect.top - size/2}px`
      btn.appendChild(ripple)
      ripple.addEventListener('animationend', () => ripple.remove())
    }
    onClick?.(e)
  }

  const base = 'btn-' + variant
  const sizes = { sm: 'text-xs px-3 py-1.5', md: '', lg: 'text-base px-6 py-3' }

  return (
    <button
      ref={ref}
      className={clsx(base, sizes[size], 'ripple-wrapper', className)}
      disabled={loading || props.disabled}
      onClick={handleClick}
      {...props}
    >
      {loading ? (
        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
        </svg>
      ) : null}
      {children}
    </button>
  )
}
