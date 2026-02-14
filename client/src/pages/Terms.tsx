import { PageHero } from "../components/ui/PageHero";

export function Terms() {
    return (
        <div className="bg-cielo-main min-h-screen text-white">
            <PageHero variant="scanlines" label="LEGAL — Condiciones de Uso">
                <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-[0.9] mb-6">
                    Términos y<br />
                    <span className="text-white">Condiciones</span>
                </h1>
                <p className="text-cielo-muted font-light max-w-xl text-lg leading-relaxed mix-blend-plus-lighter opacity-90">
                    Conoce las reglas claras que rigen nuestros servicios y el uso de este sitio web. Transparencia ante todo.
                </p>
            </PageHero>

            <section className="py-24">
                <div className="container mx-auto px-6 max-w-4xl space-y-12">

                    <div className="space-y-4">
                        <h2 className="text-2xl font-bold text-white uppercase tracking-wide border-b border-white/10 pb-4">1. Aceptación de los Términos</h2>
                        <p className="text-cielo-muted font-light leading-relaxed">
                            Al acceder y utilizar el sitio web de VECTRA, aceptas estar sujeto a estos Términos y Condiciones de Uso, a todas las leyes y regulaciones aplicables, y aceptas que eres responsable del cumplimiento de cualquier ley local aplicable. Si no estás de acuerdo con alguno de estos términos, tienes prohibido el uso o acceso a este sitio.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-2xl font-bold text-white uppercase tracking-wide border-b border-white/10 pb-4">2. Licencia de Uso</h2>
                        <p className="text-cielo-muted font-light leading-relaxed mb-4">
                            Se concede permiso para descargar temporalmente una copia de los materiales (información o software) en el sitio web de VECTRA solo para visualización transitoria personal y no comercial. Esta es la concesión de una licencia, no una transferencia de título, y bajo esta licencia no puedes:
                        </p>
                        <ul className="list-disc list-inside text-cielo-muted font-light leading-relaxed space-y-2 ml-4">
                            <li>Modificar o copiar los materiales;</li>
                            <li>Utilizar los materiales para cualquier propósito comercial, o para cualquier exhibición pública (comercial o no comercial);</li>
                            <li>Intentar descompilar o aplicar ingeniería inversa a cualquier software contenido en el sitio web de VECTRA;</li>
                            <li>Eliminar cualquier derecho de autor u otras notaciones de propiedad de los materiales; o</li>
                            <li>Transferir los materiales a otra persona o "reflejar" los materiales en cualquier otro servidor.</li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-2xl font-bold text-white uppercase tracking-wide border-b border-white/10 pb-4">3. Descargo de Responsabilidad</h2>
                        <p className="text-cielo-muted font-light leading-relaxed">
                            Los materiales en el sitio web de VECTRA se proporcionan "tal cual". VECTRA no ofrece garantías, expresas o implícitas, y por la presente renuncia y niega todas las demás garantías, incluidas, entre otras, las garantías implícitas o las condiciones de comerciabilidad, idoneidad para un propósito particular o no infracción de la propiedad intelectual u otra violación de derechos.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-2xl font-bold text-white uppercase tracking-wide border-b border-white/10 pb-4">4. Limitaciones</h2>
                        <p className="text-cielo-muted font-light leading-relaxed">
                            En ningún caso VECTRA o sus proveedores serán responsables de ningún daño (incluidos, entre otros, daños por pérdida de datos o ganancias, o debido a la interrupción del negocio) que surjan del uso o la imposibilidad de usar los materiales en el sitio web de VECTRA.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-2xl font-bold text-white uppercase tracking-wide border-b border-white/10 pb-4">5. Garantía de Servicios</h2>
                        <p className="text-cielo-muted font-light leading-relaxed">
                            Nuestros servicios de instalación y productos cuentan con garantías específicas detalladas en los contratos individuales de cada proyecto. Los términos aquí descritos se refieren al uso del sitio web y no reemplazan las garantías contractuales de nuestros servicios físicos.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-2xl font-bold text-white uppercase tracking-wide border-b border-white/10 pb-4">6. Modificaciones</h2>
                        <p className="text-cielo-muted font-light leading-relaxed">
                            VECTRA puede revisar estos términos de servicio para su sitio web en cualquier momento sin previo aviso. Al utilizar este sitio web, aceptas estar sujeto a la versión actual de estos términos de servicio.
                        </p>
                    </div>

                </div>
            </section>
        </div>
    );
}
