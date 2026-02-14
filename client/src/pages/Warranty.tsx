import { PageHero } from "../components/ui/PageHero";
import { ShieldCheck, HardHat, BadgeCheck, CheckCircle2, FileText } from "lucide-react";

export function Warranty() {
    return (
        <div className="bg-cielo-main min-h-screen text-white">
            <PageHero variant="blueprint" label="GAR — Respaldo Corporativo">
                <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-[0.9] mb-6">
                    Calidad &<br />
                    <span className="text-white">Garantía</span>
                </h1>
                <p className="text-cielo-muted font-light max-w-xl text-lg leading-relaxed mix-blend-plus-lighter opacity-90">
                    En la construcción no hay margen para errores. Por eso VECTRA respalda cada m² vendido con certificaciones internacionales y garantía real por escrito.
                </p>
            </PageHero>

            {/* ── Los 3 Pilares ── */}
            <section className="py-24 border-b border-white/5">
                <div className="container mx-auto px-6 max-w-6xl">
                    <div className="grid md:grid-cols-3 gap-12">

                        {/* Pilar 1 */}
                        <div className="bg-[#0a0a0a] border border-white/5 p-8 group hover:border-cielo-sec/30 transition-colors">
                            <BadgeCheck className="w-12 h-12 text-cielo-sec mb-6" />
                            <h3 className="text-xl font-bold uppercase tracking-tight mb-4 text-white">Certificación ISO</h3>
                            <p className="text-cielo-muted text-sm leading-relaxed mb-6 font-light">
                                Nuestros proveedores (Plasbil, Knauf) cuentan con certificación <strong>ISO 9001:2015</strong> en sus plantas de producción, asegurando que cada lote de material cumple con los mismos estándares de rigidez y acabado.
                            </p>
                            <ul className="space-y-2">
                                <li className="text-xs text-white/60 flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-cielo-sec" /> Norma ASTM C645 (Perfiles)</li>
                                <li className="text-xs text-white/60 flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-cielo-sec" /> Norma IBNORCA (Bolivia)</li>
                            </ul>
                        </div>

                        {/* Pilar 2 */}
                        <div className="bg-[#0a0a0a] border border-white/5 p-8 group hover:border-cielo-sec/30 transition-colors">
                            <HardHat className="w-12 h-12 text-cielo-sec mb-6" />
                            <h3 className="text-xl font-bold uppercase tracking-tight mb-4 text-white">Seguridad Total</h3>
                            <p className="text-cielo-muted text-sm leading-relaxed mb-6 font-light">
                                Operamos con total transparencia fiscal y operativa. Cada compra es <strong>100% facturada</strong>, garantizando tu crédito fiscal y la legalidad de la transacción para empresas constructoras.
                            </p>
                            <ul className="space-y-2">
                                <li className="text-xs text-white/60 flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-cielo-sec" /> NIT Legalmente Establecido</li>
                                <li className="text-xs text-white/60 flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-cielo-sec" /> Personal Asegurado</li>
                            </ul>
                        </div>

                        {/* Pilar 3 */}
                        <div className="bg-[#0a0a0a] border border-white/5 p-8 group hover:border-cielo-sec/30 transition-colors">
                            <ShieldCheck className="w-12 h-12 text-cielo-sec mb-6" />
                            <h3 className="text-xl font-bold uppercase tracking-tight mb-4 text-white">Garantía Real</h3>
                            <p className="text-cielo-muted text-sm leading-relaxed mb-6 font-light">
                                Si el material presenta defectos de fabricación (decoloración prematura, deformación bajo condiciones normales), lo reponemos. Sin letra chica.
                            </p>
                            <div className="bg-white/5 border border-white/10 p-4 text-center">
                                <span className="block text-3xl font-black text-white mb-1">365 Días</span>
                                <span className="text-[10px] uppercase tracking-widest text-cielo-muted">De Cobertura Directa</span>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* ── Política de Garantía (Texto Legal) ── */}
            <section className="py-24 bg-[#080808]">
                <div className="container mx-auto px-6 max-w-4xl">
                    <div className="flex items-center gap-4 mb-8">
                        <FileText className="w-6 h-6 text-white/40" />
                        <h2 className="text-2xl font-bold uppercase tracking-tight text-white">
                            Cobertura de Garantía VECTRA
                        </h2>
                    </div>

                    <div className="space-y-8 text-cielo-muted font-light text-sm leading-relaxed">
                        <div>
                            <h4 className="text-white font-bold uppercase tracking-wider text-xs mb-3">1. Alcance</h4>
                            <p>
                                La garantía cubre defectos de fabricación en placas de PVC, placas de yeso y perfilería metálica adquiridos directamente en VECTRA o distribuidores autorizados. Incluye decoloración por rayos UV (en PVC certificado), desprendimiento de capas y corrosión prematura en perfiles (bajo condiciones de humedad estándar).
                            </p>
                        </div>
                        <div>
                            <h4 className="text-white font-bold uppercase tracking-wider text-xs mb-3">2. Exclusiones</h4>
                            <p>
                                No cubre daños ocasionados por mala instalación (si fue realizada por terceros no certificados), modificaciones estructurales no autorizadas, desastres naturales, o uso de productos de limpieza abrasivos no recomendados.
                            </p>
                        </div>
                        <div>
                            <h4 className="text-white font-bold uppercase tracking-wider text-xs mb-3">3. Proceso de Reclamo</h4>
                            <p>
                                Para ejecutar la garantía, el cliente debe presentar la factura original de compra. Nuestro equipo técnico realizará una inspección en sitio en un plazo no mayor a 48 horas hábiles para validar el defecto.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
