import { PageHero } from "../components/ui/PageHero";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const suppliers = [
    {
        name: "PLASBIL",
        category: "PVC de Alta Gama",
        desc: "Líder brasileño en revestimientos de PVC. Sus láminas destacan por tener el mayor calibre del mercado (8mm - 10mm) y certificación ignífuga.",
        country: "Brasil"
    },
    {
        name: "KNAUF",
        category: "Sistemas Drywall",
        desc: "Tecnología alemana en placas de yeso cartón. Proveedor oficial de nuestras soluciones acústicas y resistentes al fuego.",
        country: "Alemania"
    },
    {
        name: "DURLOCK",
        category: "Placas de Yeso",
        desc: "El estándar en construcción en seco en la región. Garantía de planimetría perfecta para cielos rasos y tabiques.",
        country: "Argentina"
    },
    {
        name: "TIGRE",
        category: "Soluciones Hidrosanitarias",
        desc: "Complementos y accesorios de PVC rígido para acabados y ductos técnicos en nuestros cielos falsos.",
        country: "Brasil"
    },
    {
        name: "CORAL",
        category: "Pinturas y Revestimientos",
        desc: "Acabados finales de alta durabilidad para nuestras estructuras de Drywall y Superboard.",
        country: "Brasil"
    },
    {
        name: "VECTRA TECH",
        category: "Perfilería Galvanizada",
        desc: "Nuestra línea propia de estructura metálica. Perfilería F47 y montantes con galvanizado Z275 certificado.",
        country: "Bolivia"
    }
];

export function Suppliers() {
    return (
        <div className="bg-cielo-main min-h-screen text-white">
            <PageHero variant="dotmatrix" label="PARTNERS — Cadena de Suministro">
                <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-[0.9] mb-6">
                    Nuestros<br />
                    <span className="text-white">Proveedores</span>
                </h1>
                <p className="text-cielo-muted font-light max-w-xl text-lg leading-relaxed mix-blend-plus-lighter opacity-90">
                    No improvisamos con materiales genéricos. Trabajamos exclusivamente con marcas certificadas que garantizan la durabilidad de tu inversión.
                </p>
            </PageHero>

            {/* ── Suppliers Grid ── */}
            <section className="py-24 border-b border-white/5">
                <div className="container mx-auto px-6 max-w-6xl">
                    <div className="grid md:grid-cols-2 gap-x-12 gap-y-16">
                        {suppliers.map((brand, idx) => (
                            <div key={idx} className="group border-b border-white/10 pb-12 hover:border-white/30 transition-colors">
                                <div className="flex justify-between items-start mb-6">
                                    <h2 className="text-4xl md:text-5xl font-black text-white/20 group-hover:text-white transition-colors uppercase tracking-tighter">
                                        {brand.name}
                                    </h2>
                                    <span className="text-[10px] uppercase tracking-widest border border-white/10 px-2 py-1 rounded-full text-cielo-muted group-hover:border-cielo-sec group-hover:text-cielo-sec transition-colors">
                                        {brand.country}
                                    </span>
                                </div>

                                <span className="text-cielo-sec font-bold uppercase tracking-widest text-xs mb-3 block">
                                    {brand.category}
                                </span>

                                <p className="text-cielo-muted font-light leading-relaxed text-sm max-w-md">
                                    {brand.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CTA / Calidad ── */}
            <section className="py-24 bg-[#080808]">
                <div className="container mx-auto px-6 max-w-6xl text-center">
                    <h3 className="text-2xl font-bold text-white mb-6">¿Eres proveedor o fabricante?</h3>
                    <p className="text-cielo-muted mb-8 max-w-2xl mx-auto">
                        Siempre buscamos innovaciones en sistemas constructivos ligeros. Si tu producto cumple nuestros estándares de calidad, queremos conocerte.
                    </p>
                    <Link to="/contact" className="inline-flex items-center gap-2 bg-white text-black px-8 py-3 uppercase tracking-widest text-xs font-bold hover:bg-cielo-sec hover:text-white transition-colors">
                        Contactar Compras <ArrowUpRight className="w-4 h-4" />
                    </Link>
                </div>
            </section>
        </div>
    );
}
