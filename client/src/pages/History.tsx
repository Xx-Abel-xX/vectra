import { PageHero } from "../components/ui/PageHero";

const milestones = [
    {
        year: "2015",
        title: "Fundación en Santa Cruz",
        desc: "VECTRA inicia operaciones identificando la necesidad de sistemas constructivos más eficientes frente a la humedad cruceña."
    },
    {
        year: "2017",
        title: "Primera Importación Directa",
        desc: "Establecemos alianzas con fabricantes de Brasil para traer PVC de alto calibre (8mm) al mercado local."
    },
    {
        year: "2019",
        title: "División Drywall",
        desc: "Incorporamos sistemas de tabiquería seca (Knauf/Durlock) para ofrecer soluciones completas de obra blanca."
    },
    {
        year: "2021",
        title: "Expansión a Proyectos Industriales",
        desc: "Ejecutamos nuestro primer proyecto de más de 5,000 m² para una planta industrial en el Parque Latinoamericano."
    },
    {
        year: "2024",
        title: "Nueva Sede y Showroom",
        desc: "Inauguramos oficinas centrales con showroom experiencial en el 4to Anillo."
    },
    {
        year: "2026",
        title: "Liderazgo Nacional",
        desc: "Consolidados como referentes técnicos con más de 500,000 m² instalados en todo Bolivia."
    }
];

export function History() {
    return (
        <div className="bg-cielo-main min-h-screen text-white">
            <PageHero variant="dotmatrix" label="HIS — Trayectoria">
                <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-[0.9] mb-6">
                    Nuestra<br />
                    <span className="text-white">Historia</span>
                </h1>
                <p className="text-cielo-muted font-light max-w-xl text-lg leading-relaxed mix-blend-plus-lighter opacity-90">
                    Una década transformando la construcción en seco en Bolivia. De un emprendimiento local a referentes nacionales.
                </p>
            </PageHero>

            {/* ── Timeline Section ── */}
            <section className="py-24">
                <div className="container mx-auto px-6 max-w-4xl relative">

                    {/* Vertical Line */}
                    <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2 transform hidden md:block" />
                    <div className="absolute left-6 top-0 bottom-0 w-px bg-white/10 md:hidden" />

                    <div className="space-y-24">
                        {milestones.map((milestone, idx) => (
                            <div key={idx} className={`relative flex flex-col md:flex-row items-center gap-8 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>

                                {/* Content Side */}
                                <div className="flex-1 pl-12 md:pl-0 md:text-right w-full">
                                    <div className={`md:pr-12 ${idx % 2 !== 0 ? 'md:text-left md:pl-12 md:pr-0' : ''}`}>
                                        <span className="text-4xl font-black text-white/5 uppercase tracking-tighter absolute -mt-4 -ml-4 select-none pointer-events-none md:static md:block md:mb-2 md:text-6xl md:text-white/5 md:-mr-4">
                                            {milestone.year}
                                        </span>
                                        <h3 className="text-xl font-bold text-white mb-2 uppercase tracking-wide relative z-10 flex items-center md:inline-flex md:items-end gap-3 md:flex-col md:gap-0">
                                            <span className="md:hidden text-white/40 text-sm font-mono mr-2">{milestone.year}</span>
                                            {milestone.title}
                                        </h3>
                                        <p className="text-cielo-muted font-light leading-relaxed text-sm">
                                            {milestone.desc}
                                        </p>
                                    </div>
                                </div>

                                {/* Center Dot */}
                                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-4 h-4 bg-black border-2 border-white rounded-full z-10 hidden md:block shadow-[0_0_20px_rgba(255,255,255,0.3)]" />
                                <div className="absolute left-6 -translate-x-1/2 w-3 h-3 bg-black border border-white/50 rounded-full z-10 md:hidden" />

                                {/* Empty Side for Balance (Desktop) */}
                                <div className="flex-1 hidden md:block" />
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            {/* ── Stats ── */}
            <section className="py-24 border-t border-white/5 bg-[#080808]">
                <div className="container mx-auto px-6 max-w-6xl">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
                        <div>
                            <span className="block text-4xl md:text-5xl font-black text-white mb-2">10+</span>
                            <span className="text-xs uppercase tracking-widest text-cielo-muted">Años de experiencia</span>
                        </div>
                        <div>
                            <span className="block text-4xl md:text-5xl font-black text-white mb-2">500k</span>
                            <span className="text-xs uppercase tracking-widest text-cielo-muted">m² Instalados</span>
                        </div>
                        <div>
                            <span className="block text-4xl md:text-5xl font-black text-white mb-2">350+</span>
                            <span className="text-xs uppercase tracking-widest text-cielo-muted">Proyectos Grandes</span>
                        </div>
                        <div>
                            <span className="block text-4xl md:text-5xl font-black text-white mb-2">100%</span>
                            <span className="text-xs uppercase tracking-widest text-cielo-muted">Garonatía Real</span>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
