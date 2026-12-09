import { usePageTitle } from '@/hooks/usePageTitle'

export default function ReturnsPolicy() {
  usePageTitle('Devoluciones')
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <p className="text-xs font-bold uppercase tracking-widest text-hops-green mb-2">Información legal</p>
      <h1 className="font-display text-5xl md:text-6xl uppercase text-hops-white mb-10">Devoluciones y cambios</h1>

      <div className="space-y-8 text-hops-muted leading-relaxed">

        <section>
          <h2 className="font-display text-2xl text-hops-white uppercase mb-3">Productos alimenticios</h2>
          <p>Las cervezas artesanales son productos alimenticios perecederos. Por razones de seguridad e higiene alimentaria, <strong className="text-hops-white">no se aceptan devoluciones ni cambios</strong> de productos que hayan salido de nuestras instalaciones en perfectas condiciones.</p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-hops-white uppercase mb-3">Derecho de arrepentimiento</h2>
          <p>Según el artículo 34 de la Ley 24.240 de Defensa del Consumidor, el comprador tiene derecho a revocar la aceptación de la compra dentro de los <strong className="text-hops-white">10 días hábiles</strong> contados a partir de la fecha de entrega.</p>
          <p className="mt-3">Sin embargo, este derecho <strong className="text-hops-white">no aplica a bienes que por su naturaleza no puedan ser devueltos</strong> (artículo 34, segundo párrafo), entre los que se encuentran los productos alimenticios y perecederos como la cerveza artesanal.</p>
          <p className="mt-3">Si deseás cancelar un pedido, podés hacerlo mientras el mismo <strong className="text-hops-white">no haya sido preparado ni despachado</strong>. Para cancelar, contactanos de inmediato por WhatsApp.</p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-hops-white uppercase mb-3">Productos defectuosos o en mal estado</h2>
          <p>Si recibís un producto con defectos de fabricación, golpeado, roto o en condiciones distintas a las descritas, <strong className="text-hops-white">contactanos dentro de las 24 horas de recibido el pedido</strong> por WhatsApp con foto del producto. Evaluaremos cada caso y, de corresponder, realizaremos el reemplazo sin cargo.</p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-hops-white uppercase mb-3">Contacto</h2>
          <p>Para gestionar cualquier reclamo contactanos por WhatsApp o a través de Instagram <strong className="text-hops-white">@mr.hopsbeer</strong>.</p>
        </section>

        <p className="text-xs text-hops-border pt-4 border-t border-hops-border">Última actualización: mayo 2025. Titular: Julián Marcelo Pesci — CUIT 20-36257061-2.</p>
      </div>
    </div>
  )
}
