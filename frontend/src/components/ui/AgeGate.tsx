import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

const STORAGE_KEY = 'age_verified'

export default function AgeGate() {
  const [visible, setVisible] = useState(false)
  const navigate = useNavigate()
  const dialogRef = useRef<HTMLDivElement>(null)
  const acceptRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!localStorage.getItem(STORAGE_KEY)) {
      setVisible(true)
    }
  }, [])

  // Mientras el control está abierto: foco inicial, foco atrapado y sin scroll de fondo
  useEffect(() => {
    if (!visible) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    acceptRef.current?.focus()

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || !dialogRef.current) return
      const focusables = dialogRef.current.querySelectorAll<HTMLElement>('button, a[href]')
      if (focusables.length === 0) return
      const first = focusables[0]
      const last  = focusables[focusables.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = prevOverflow
    }
  }, [visible])

  if (!visible) return null

  const accept = () => {
    localStorage.setItem(STORAGE_KEY, 'true')
    setVisible(false)
  }

  const deny = () => {
    navigate('/edad-bloqueada', { replace: true })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-hops-black/95 backdrop-blur-sm p-4">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="age-gate-title"
        aria-describedby="age-gate-desc"
        className="bg-hops-card border border-hops-border rounded-sm p-8 max-w-sm w-full text-center"
      >
        {/* Mascota (provisoria hasta tener el logo en SVG) */}
        <img
          src="/logo-mascota.png"
          alt=""
          width={112}
          height={112}
          className="w-28 h-28 mx-auto mb-5 object-contain"
        />

        <h2 id="age-gate-title" className="font-display text-2xl uppercase tracking-wider text-hops-white mb-2">
          Mr. Hops Beer
        </h2>
        <p id="age-gate-desc" className="text-hops-muted text-sm mb-8">
          Para ingresar debés confirmar que tenés 18 años o más.
        </p>

        <div className="flex flex-col gap-2">
          <button ref={acceptRef} onClick={accept} className="btn-primary w-full">
            Sí, soy mayor de 18
          </button>
          <button
            onClick={deny}
            className="w-full py-2.5 text-sm text-hops-muted underline underline-offset-4 hover:text-hops-white transition-colors rounded"
          >
            No, soy menor
          </button>
        </div>

        <p className="text-xs text-hops-muted mt-6 uppercase tracking-widest">
          Beber con moderación. Prohibida la venta a menores de 18 años.
        </p>
      </div>
    </div>
  )
}
