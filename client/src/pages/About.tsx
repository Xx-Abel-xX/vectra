import { PageHero } from "../components/ui/PageHero";
import { Award, Users, TrendingUp } from "lucide-react";

export function About() {
    return (
        <div className="bg-cielo-main min-h-screen text-white">
            {/* ── Hero Section ── */}
            {/* PageHero ya maneja su propio contenedor interno, generalmente. */}
            <PageHero variant="blueprint" label="NOS — Identidad Corporativa">
                <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-[0.9] mb-6">
                    Expertos en<br />
                    <span className="text-white">Cielo Falso PVC</span>
                </h1>
                <p className="text-cielo-muted font-light max-w-xl text-lg leading-relaxed mix-blend-plus-lighter opacity-90">
                    Transformamos espacios en Santa Cruz con sistemas constructivos ligeros, duraderos y de instalación rápida.
                    Más que vendedores, somos <span className="text-white font-medium">expertos certificados en el acabado final</span>.
                </p>
            </PageHero>

            {/* ── Historia & Origen ── */}
            <section className="py-24 border-b border-white/5">
                <div className="container mx-auto px-6 max-w-6xl grid md:grid-cols-2 gap-16 items-center">
                    <div className="space-y-8">
                        <span className="text-cielo-muted/80 font-bold tracking-[0.2em] text-xs uppercase border-b border-white/10 pb-2 inline-block">
                            Nuestra Historia
                        </span>

                        <h2 className="text-3xl font-bold uppercase tracking-tight leading-none text-white">
                            Innovando el Techo<br />Cruceño desde 2015
                        </h2>

                        <div className="space-y-6 text-cielo-muted font-light leading-relaxed text-base opacity-90">
                            <p>
                                VECTRA nació al identificar un problema común en la construcción boliviana: el uso excesivo de materiales pesados, costosos y difíciles de mantener como el yeso tradicional.
                            </p>
                            <p>
                                Vimos en el <strong className="text-white font-bold">PVC (Policloruro de Vinilo)</strong> la solución perfecta: un material resistente a la humedad de nuestro clima tropical, inmune a termitas, ignífugo y que no requiere pintura jamás.
                            </p>
                            <p>
                                Hoy, somos referentes en la importación e instalación de Cielos Falsos de PVC, Drywall y Revestimientos WPC, brindando soluciones "Llave en Mano" a hogares, hospitales y grandes industrias.
                            </p>
                        </div>
                    </div>

                    {/* Image Placeholder - History (REMOVED ZOOM) */}
                    <div className="relative aspect-square md:aspect-[4/3] bg-cielo-muted/5 border border-white/10 rounded-sm overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent opacity-20" />
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            {/* Static text, NO hover scale */}
                            <span className="text-white/5 font-black text-6xl md:text-8xl uppercase tracking-tighter select-none">
                                2015-26
                            </span>
                        </div>
                        <div className="absolute bottom-6 left-6 right-6 p-4 bg-[#0a0a0a]/90 backdrop-blur-md border border-white/10 shadow-2xl">
                            <p className="text-xs text-white uppercase tracking-widest font-bold">Más de 500,000 m² instalados</p>
                            <p className="text-[11px] text-cielo-muted mt-1">En proyectos residenciales y comerciales en todo el país.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Valores / Por qué nosotros ── */}
            <section className="py-24 bg-[#080808]">
                <div className="container mx-auto px-6 max-w-6xl">
                    <div className="grid md:grid-cols-3 gap-12">

                        {/* Card 1 - NO ZOOM */}
                        <div className="border border-white/5 p-8 hover:bg-white/5 transition-colors group bg-[#0a0a0a]">
                            <Award className="w-10 h-10 text-white/80 mb-6" /> {/* Removed group-hover:scale */}
                            <h3 className="text-xl font-bold uppercase tracking-tight mb-4 text-white">Calidad Certificada</h3>
                            <p className="text-cielo-muted text-sm leading-relaxed font-light opacity-80">
                                Importamos placas de PVC con alto calibre (<strong className="text-white">7mm - 10mm</strong>), garantizando rigidez y durabilidad. No trabajamos con material "papel" que se ondula con el calor.
                            </p>
                        </div>

                        {/* Card 2 - NO ZOOM */}
                        <div className="border border-white/5 p-8 hover:bg-white/5 transition-colors group bg-[#0a0a0a]">
                            <Users className="w-10 h-10 text-white/80 mb-6" /> {/* Removed group-hover:scale */}
                            <h3 className="text-xl font-bold uppercase tracking-tight mb-4 text-white">Instalación Experta</h3>
                            <p className="text-cielo-muted text-sm leading-relaxed font-light opacity-80">
                                Nuestro equipo está altamente capacitado. Usamos estructura metálica galvanizada normativa cada <strong className="text-white">60cm</strong>, asegurando de por vida que tu techo no se pandee.
                            </p>
                        </div>

                        {/* Card 3 - NO ZOOM */}
                        <div className="border border-white/5 p-8 hover:bg-white/5 transition-colors group bg-[#0a0a0a]">
                            <TrendingUp className="w-10 h-10 text-white/80 mb-6" /> {/* Removed group-hover:scale */}
                            <h3 className="text-xl font-bold uppercase tracking-tight mb-4 text-white">Garantía Real</h3>
                            <p className="text-cielo-muted text-sm leading-relaxed font-light opacity-80">
                                Ofrecemos garantía por escrito en materiales e instalación. Si el material se decolora o la estructura cede, respondemos inmediatamente sin excusas.
                            </p>
                        </div>

                    </div>
                </div>
            </section>




        </div>
    );
}
