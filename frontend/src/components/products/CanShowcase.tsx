import { type BeerStyle } from '@/lib/beerStyles'
import { cn } from '@/lib/utils'

interface Props {
  beer: BeerStyle
  alt: string
  /** card = listado de productos · detail = ficha individual */
  size?: 'card' | 'detail'
  className?: string
}

/**
 * Ficha visual de una lata: la foto recortada de la lata real sobre el color
 * de su estilo. Si todavía no hay foto de la lata, muestra el nombre del
 * estilo sobre su color en lugar de una imagen inventada.
 */
export default function CanShowcase({ beer, alt, size = 'card', className }: Props) {
  const bg  = `var(${beer.colorVar})`
  const ink = `var(${beer.inkVar})`
  const isCard = size === 'card'

  return (
    <div
      className={cn(
        'relative w-full overflow-hidden isolate flex items-end justify-center',
        isCard ? 'h-80' : 'h-[26rem] md:h-full md:min-h-[32rem]',
        className,
      )}
      style={{ backgroundColor: bg, color: ink }}
    >
      {/* Luz central + viñeta para que la lata se despegue del fondo */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 60% 55% at 50% 45%, rgba(255,255,255,0.28), rgba(255,255,255,0) 70%),' +
            'radial-gradient(ellipse 120% 90% at 50% 40%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.28) 100%)',
        }}
      />

      {/* Estilo cervecero */}
      {beer.canImage && (
        <span
          className={cn(
            'absolute z-10 top-3 left-3 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em]',
            'bg-black/15 backdrop-blur-[2px]',
            !isCard && 'top-5 left-5 text-xs px-3',
          )}
        >
          {beer.style}
        </span>
      )}

      {beer.canImage ? (
        <>
          {/* Sombra de apoyo */}
          <div
            aria-hidden
            className={cn(
              'absolute left-1/2 -translate-x-1/2 rounded-[50%] bg-black/35 blur-md',
              isCard ? 'bottom-4 w-28 h-4' : 'bottom-8 w-44 h-6',
            )}
          />
          <img
            src={beer.canImage}
            alt={alt}
            loading="lazy"
            decoding="async"
            className={cn(
              'relative object-contain drop-shadow-[0_18px_22px_rgba(0,0,0,0.35)]',
              'transition-transform duration-500 ease-out group-hover:-translate-y-1.5 group-hover:-rotate-2',
              isCard ? 'h-64 mb-4' : 'h-[20rem] md:h-[24rem] mb-10',
            )}
          />
        </>
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-6 text-center">
          <span className={cn('font-display uppercase tracking-wider leading-none', isCard ? 'text-4xl' : 'text-6xl')}>
            {beer.name}
          </span>
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] opacity-70">
            Foto de la lata próximamente
          </span>
        </div>
      )}
    </div>
  )
}
