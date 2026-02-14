import { PageHero } from "../components/ui/PageHero";

export function Privacy() {
    return (
        <div className="bg-cielo-main min-h-screen text-white">
            <PageHero variant="scanlines" label="LEGAL — Protección de Datos">
                <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-[0.9] mb-6">
                    Política de<br />
                    <span className="text-white">Privacidad</span>
                </h1>
                <p className="text-cielo-muted font-light max-w-xl text-lg leading-relaxed mix-blend-plus-lighter opacity-90">
                    Tu confianza es nuestra base. Aquí explicamos cómo protegemos y cuidamos tu información personal.
                </p>
            </PageHero>

            <section className="py-24">
                <div className="container mx-auto px-6 max-w-4xl space-y-12">

                    <div className="space-y-4">
                        <h2 className="text-2xl font-bold text-white uppercase tracking-wide border-b border-white/10 pb-4">1. Recolección de Información</h2>
                        <p className="text-cielo-muted font-light leading-relaxed">
                            En VECTRA, recolectamos información personal que nos proporcionas directamente cuando solicitas una cotización, te pones en contacto con nosotros o te suscribes a nuestros boletines. Esta información puede incluir tu nombre, dirección de correo electrónico, número de teléfono y dirección del proyecto.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-2xl font-bold text-white uppercase tracking-wide border-b border-white/10 pb-4">2. Uso de la Información</h2>
                        <ul className="list-disc list-inside text-cielo-muted font-light leading-relaxed space-y-2">
                            <li>Para proporcionar y mantener nuestros servicios de instalación y venta.</li>
                            <li>Para notificarte sobre cambios en nuestros servicios o estado de tu proyecto.</li>
                            <li>Para permitirte participar en funciones interactivas cuando elijas hacerlo.</li>
                            <li>Para proporcionar atención al cliente y soporte técnico.</li>
                            <li>Para recopilar análisis o información valiosa que nos permita mejorar nuestro servicio.</li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-2xl font-bold text-white uppercase tracking-wide border-b border-white/10 pb-4">3. Protección de Datos</h2>
                        <p className="text-cielo-muted font-light leading-relaxed">
                            La seguridad de tus datos es importante para nosotros, pero recuerda que ningún método de transmisión por Internet o método de almacenamiento electrónico es 100% seguro. Nos esforzamos por utilizar medios comercialmente aceptables para proteger tu información personal per no podemos garantizar su seguridad absoluta.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-2xl font-bold text-white uppercase tracking-wide border-b border-white/10 pb-4">4. Divulgación a Terceros</h2>
                        <p className="text-cielo-muted font-light leading-relaxed">
                            No vendemos, comerciamos ni transferimos a terceros tu información de identificación personal. Esto no incluye a terceros de confianza que nos asisten en la operación de nuestro sitio web, la realización de nuestro negocio o el servicio a nuestros usuarios, siempre que dichas partes acuerden mantener esta información confidencial.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-2xl font-bold text-white uppercase tracking-wide border-b border-white/10 pb-4">5. Contacto</h2>
                        <p className="text-cielo-muted font-light leading-relaxed">
                            Si tienes preguntas sobre esta Política de Privacidad, puedes contactarnos a través de nuestro correo electrónico: <a href="mailto:info@vectra.bo" className="text-cielo-sec hover:text-white transition-colors">info@vectra.bo</a> o visitándonos en nuestras oficinas en Santa Cruz, Bolivia.
                        </p>
                    </div>

                </div>
            </section>
        </div>
    );
}
