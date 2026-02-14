import { PageHero } from "../components/ui/PageHero";
import { Ruler, Layers, CheckCircle2, XCircle, Zap } from "lucide-react";

export function Systems() {
    return (
        <div className="bg-cielo-main min-h-screen text-white">
            <PageHero variant="blueprint" label="SYS — Metodología Técnica">
                <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-[0.9] mb-6">
                    Sistemas<br />
                    <span className="text-white">Constructivos</span>
                </h1>
                <p className="text-cielo-muted font-light max-w-xl text-lg leading-relaxed mix-blend-plus-lighter opacity-90">
                    No vendemos "metros cuadrados". Instalamos sistemas técnicos calculados para durar 20 años sin deformaciones.
                </p>
            </PageHero>

            {/* ── El Estándar VECTRA (PVC) ── */}
            <section className="py-24 border-b border-white/5">
                <div className="container mx-auto px-6 max-w-6xl">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <div>
                            <span className="text-cielo-sec font-bold tracking-[0.2em] text-xs uppercase mb-4 block">Nuestro Sistema Principal</span>
                            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-8">
                                Cielo Falso PVC <br /> Estructura Rígida
                            </h2>
                            <p className="text-cielo-muted text-lg font-light leading-relaxed mb-8">
                                A diferencia de la instalación informal que usa alambre de amarre y listones de madera, nosotros utilizamos exclusivamente <strong>Perfilería Metálica Galvanizada F47</strong> fijada rígidamente.
                            </p>

                            <ul className="space-y-4">
                                <li className="flex items-start gap-4">
                                    <div className="bg-cielo-sec/20 p-2 rounded-full mt-1">
                                        <Ruler className="w-5 h-5 text-cielo-sec" />
                                    </div>
                                    <div>
                                        <strong className="text-white block uppercase text-sm mb-1">Modulación cada 60cm</strong>
                                        <span className="text-cielo-muted text-sm">La mayoría instala cada 80-100cm para ahorrar material. Nosotros no. Esto evita el "pandeo" (ondas) con el calor.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-4">
                                    <div className="bg-cielo-sec/20 p-2 rounded-full mt-1">
                                        <Layers className="w-5 h-5 text-cielo-sec" />
                                    </div>
                                    <div>
                                        <strong className="text-white block uppercase text-sm mb-1">Doble Estructura</strong>
                                        <span className="text-cielo-muted text-sm">Usamos perfiles maestros (primarios) y secundarios, creando una retícula indeformable.</span>
                                    </div>
                                </li>
                            </ul>
                        </div>

                        {/* Diagrama Conceptual (Placeholder Técnico) */}
                        <div className="relative aspect-square md:aspect-video bg-[#0a0a0a] border border-white/10 flex items-center justify-center overflow-hidden">
                            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
                            <div className="relative z-10 text-center">
                                <span className="text-6xl font-black text-white/10 block mb-2">0.60m</span>
                                <span className="text-xs uppercase tracking-widest text-cielo-muted border-t border-white/20 pt-2 block">Distancia Máxima entre Apoyos</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Proceso de Instalación ── */}
            <section className="py-24 bg-[#080808]">
                <div className="container mx-auto px-6 max-w-6xl">
                    <h3 className="text-2xl font-black uppercase tracking-tight text-white mb-16 text-center">Etapas de Montaje</h3>

                    <div className="grid md:grid-cols-4 gap-8">
                        {[
                            { step: "01", title: "Nivelación Láser", desc: "Definimos la altura exacta (Correlatividad) en todo el perímetro para garantizar planimetría perfecta." },
                            { step: "02", title: "Estructura Perimetral", desc: "Fijación de angulares/molduras con tarugos expansivos cada 40cm." },
                            { step: "03", title: "Retícula Portante", desc: "Instalación de perfiles F47 o soleras galvanizadas cada 60cm al hilo." },
                            { step: "04", title: "Emplacado & Acabado", desc: "Montaje de placas PVC machihembradas con tornillo T1 (Punta aguja) invisible." }
                        ].map((item, idx) => (
                            <div key={idx} className="relative pl-8 border-l border-white/10 md:border-l-0 md:border-t md:pt-8 group hover:border-cielo-sec transition-colors">
                                <span className="absolute left-[-10px] top-0 md:top-[-10px] md:left-0 w-5 h-5 bg-[#0a0a0a] border border-white/20 group-hover:border-cielo-sec rounded-full transition-colors flex items-center justify-center">
                                    <div className="w-1.5 h-1.5 bg-white rounded-full group-hover:bg-cielo-sec" />
                                </span>
                                <span className="text-4xl font-black text-white/5 absolute right-4 top-4 select-none">{item.step}</span>
                                <h4 className="text-white font-bold uppercase tracking-wide text-sm mb-3">{item.title}</h4>
                                <p className="text-xs text-cielo-muted leading-relaxed font-light">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Comparativa: VECTRA vs Mercado Informal ── */}
            <section className="py-24 border-t border-white/5">
                <div className="container mx-auto px-6 max-w-4xl">
                    <h3 className="text-2xl font-black uppercase tracking-tight text-center mb-12">
                        ¿Por qué elegir VECTRA?
                    </h3>

                    <div className="grid md:grid-cols-2 gap-0 border border-white/10">
                        {/* Lo Barato */}
                        <div className="p-8 bg-[#0a0a0a]/50 border-b md:border-b-0 md:border-r border-white/10 opacity-60 hover:opacity-100 transition-opacity">
                            <div className="flex items-center gap-3 mb-6 text-red-500">
                                <XCircle className="w-6 h-6" />
                                <span className="font-bold uppercase tracking-widest text-xs">Instalación Informal</span>
                            </div>
                            <ul className="space-y-4 text-sm font-light text-cielo-muted">
                                <li className="flex gap-3"><span className="text-red-500/50">×</span> Estructura cada 80-100cm (Se pandea).</li>
                                <li className="flex gap-3"><span className="text-red-500/50">×</span> Uso de madera (Atrae termitas).</li>
                                <li className="flex gap-3"><span className="text-red-500/50">×</span> Fijación con alambre (Se oxida/Cede).</li>
                                <li className="flex gap-3"><span className="text-red-500/50">×</span> Sin garantía real.</li>
                            </ul>
                        </div>

                        {/* VECTRA */}
                        <div className="p-8 bg-cielo-sec/5 border border-cielo-sec/20 relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-2">
                                <Zap className="w-4 h-4 text-cielo-sec animate-pulse" />
                            </div>
                            <div className="flex items-center gap-3 mb-6 text-cielo-sec">
                                <CheckCircle2 className="w-6 h-6" />
                                <span className="font-bold uppercase tracking-widest text-xs">Estándar VECTRA</span>
                            </div>
                            <ul className="space-y-4 text-sm font-medium text-white">
                                <li className="flex gap-3"><span className="text-cielo-sec">✓</span> Modulación estricta cada 60cm.</li>
                                <li className="flex gap-3"><span className="text-cielo-sec">✓</span> 100% Acero Galvanizado Z275.</li>
                                <li className="flex gap-3"><span className="text-cielo-sec">✓</span> Fijación Rígida (Tornillos).</li>
                                <li className="flex gap-3"><span className="text-cielo-sec">✓</span> 1 Año de Garantía Directa.</li>
                            </ul>
                        </div>
                    </div>

                </div>
            </section>
        </div>
    );
}
