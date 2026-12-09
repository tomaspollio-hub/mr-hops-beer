import { useEffect } from 'react'

const SITE = 'Mr. Hops Beer'

/** Pone el <title> de la pestaña: "Página · Mr. Hops Beer" (o el título base si no hay página). */
export function usePageTitle(page?: string | null) {
  useEffect(() => {
    document.title = page ? `${page} · ${SITE}` : `${SITE} — Cervecería Artesanal`
  }, [page])
}
