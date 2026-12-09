import { usePageTitle } from '@/hooks/usePageTitle'

export default function TermsAndConditions() {
  usePageTitle('Términos y condiciones')
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <p className="text-xs font-bold uppercase tracking-widest text-hops-green mb-2">Información legal</p>
      <h1 className="font-display text-5xl md:text-6xl uppercase text-hops-white mb-10">Términos y condiciones</h1>

      <div className="space-y-8 text-hops-muted leading-relaxed">

        <section>
          <h2 className="font-display text-2xl text-hops-white uppercase mb-3">Titular del sitio</h2>
          <p><strong className="text-hops-white">Razón social:</strong> Julián Marcelo Pesci<br />
          <strong className="text-hops-white">CUIT:</strong> 20-36257061-2<br />
          <strong className="text-hops-white">Domicilio:</strong> Neuquén (Q8302), Provincia de Neuquén, Argentina<br />
          <strong className="text-hops-white">Contacto:</strong> Instagram @mr.hopsbeer</p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-hops-white uppercase mb-3">Mayoría de edad</h2>
          <p>Este sitio comercializa bebidas alcohólicas. El acceso y la compra están <strong className="text-hops-white">estrictamente prohibidos a personas menores de 18 años</strong>, en cumplimiento de la Ley 24.788 de lucha contra el alcoholismo y normativa provincial vigente. Al completar una compra, el usuario declara tener 18 años o más.</p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-hops-white uppercase mb-3">Precios</h2>
          <p>Todos los precios publicados en el sitio son <strong className="text-hops-white">precios finales en pesos argentinos (ARS)</strong>. Mr. Hops Beer se reserva el derecho de modificar los precios sin previo aviso. El precio válido para una compra es el publicado en el momento en que se confirma el pedido.</p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-hops-white uppercase mb-3">Disponibilidad de productos</h2>
          <p>Los productos están sujetos a disponibilidad de stock. En caso de que un producto no esté disponible luego de realizado el pedido, nos comunicaremos con el cliente para ofrecer una alternativa o proceder con la cancelación y el reintegro correspondiente.</p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-hops-white uppercase mb-3">Proceso de compra</h2>
          <p>El pedido se considera confirmado una vez que el equipo de Mr. Hops lo acepta y notifica al cliente. La recepción automática del pedido no implica confirmación de disponibilidad ni de precio.</p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-hops-white uppercase mb-3">Uso del sitio</h2>
          <p>El usuario se compromete a utilizar el sitio de forma lícita y a no realizar acciones que puedan dañar, inutilizar u obstaculizar el funcionamiento del mismo. Está prohibido el uso del sitio para fines fraudulentos o ilegales.</p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-hops-white uppercase mb-3">Ley aplicable</h2>
          <p>Estos términos se rigen por las leyes de la República Argentina, en particular la Ley 24.240 de Defensa del Consumidor y sus modificatorias. Ante cualquier controversia, las partes se someten a la jurisdicción de los tribunales ordinarios de la ciudad de Neuquén.</p>
        </section>

        <p className="text-xs text-hops-border pt-4 border-t border-hops-border">Última actualización: mayo 2025.</p>
      </div>
    </div>
  )
}
