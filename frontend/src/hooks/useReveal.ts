import { useEffect, useRef, useState } from 'react'

const reducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

/**
 * Revela una sección al entrar en pantalla.
 * Si no hay IntersectionObserver o la persona pidió movimiento reducido,
 * la sección se muestra de entrada (nunca queda invisible).
 * Usar con: className={visible ? 'reveal-up' : 'reveal-pending'}
 */
export function useReveal(threshold = 0.12) {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(
    () => typeof IntersectionObserver === 'undefined' || reducedMotion(),
  )

  useEffect(() => {
    if (visible) return
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          obs.disconnect()
        }
      },
      { threshold },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold, visible])

  return { ref, visible }
}
