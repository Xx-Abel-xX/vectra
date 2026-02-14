import { BrutalistHero } from "../components/ui/BrutalistHero";
import ShinyButton from "../components/ui/ShinyButton";
import { VectraLogo } from "../components/ui/VectraLogo";
import { Link } from "react-router-dom";
import { Droplets, Thermometer, Hammer, Sparkles } from "lucide-react";

/* ─── Placeholder de imagen: muestra "WxH" en vez de imagen real ─── */
function ImgPlaceholder({ w, h, label }: { w: string; h: string; label?: string }) {
    return (
        <div className="w-full h-full bg-cielo-sec/60 border border-cielo-muted/10 flex flex-col items-center justify-center gap-2 select-none">
            <span className="text-cielo-muted/40 text-sm font-mono tracking-wider">{w}×{h}</span>
            {label && <span className="text-cielo-muted/30 text-[10px] uppercase tracking-widest">{label}</span>}
        </div>
    );
}

export function Landing() {
    return (
        <div className="bg-cielo-main min-h-screen text-white overflow-x-hidden selection:bg-cielo-light/30">

            {/* ═══════════════════════════════════════════
                HERO — VECTRA Principal
            ═══════════════════════════════════════════ */}
            <BrutalistHero className="max-w-4xl mx-auto px-6">
                <div className="flex items-center justify-center gap-4 mb-6">
                    <VectraLogo size={56} />
                    <span className="text-2xl font-bold tracking-[0.2em] text-white/60 uppercase">Vectra</span>
                </div>
                <h1 className="text-4xl md:text-7xl font-black text-white text-center mb-6 tracking-tighter uppercase leading-[0.9]">
                    Expertos en<br />Cielo Falso PVC
                </h1>
                <p className="text-base md:text-lg text-cielo-muted text-center mb-4 max-w-2xl mx-auto font-light">
                    Somos una empresa cruceña especializada en acabados. Nos especializamos exclusivamente en la
                    venta e instalación certificada de sistemas de cielo falso de PVC.
                </p>
                <p className="text-sm text-cielo-muted/60 text-center mb-10 max-w-xl mx-auto font-light italic">
                    Instalamos en tiempo récord. Sin escombros. Sin pintura. Sin preocupaciones.
                </p>
                <div className="flex justify-center gap-4">
                    <Link to="/catalog">
                        <ShinyButton className="bg-cielo-sec border border-cielo-muted/20 text-white hover:bg-cielo-sec/80 rounded-none uppercase tracking-widest text-xs px-8 py-3">
                            Ver Catálogo
                        </ShinyButton>
                    </Link>
                    <button
                        className="border border-cielo-muted/20 text-cielo-muted hover:text-white hover:border-white px-8 py-3 uppercase tracking-widest text-xs font-light transition-colors"
                        onClick={() => window.open('https://wa.me/59170000000', '_blank')}
                    >
                        WhatsApp Directo
                    </button>
                </div>
            </BrutalistHero>


            {/* ═══════════════════════════════════════════
                ¿POR QUÉ VECTRA PVC? — 4 ventajas
            ═══════════════════════════════════════════ */}
            <section className="py-24 bg-cielo-main border-t border-cielo-muted/5">
                <div className="container mx-auto px-6 max-w-6xl">
                    <div className="text-center mb-16">
                        <span className="text-[10px] uppercase tracking-[0.3em] text-cielo-muted/50 mb-4 block">Ventajas</span>
                        <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight uppercase">
                            ¿Por qué VECTRA?
                        </h2>
                        <p className="text-cielo-muted font-light mt-4 max-w-2xl mx-auto">
                            Un material diseñado para resistir lo que el yeso no puede.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-px bg-cielo-muted/10">
                        {ventajas.map((v, i) => (
                            <div key={i} className="bg-cielo-main p-8 md:p-10 group hover:bg-cielo-sec/40 transition-all duration-250 ease-[cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-0.5">
                                <div className="flex items-start gap-5">
                                    <div className="w-12 h-12 border border-cielo-muted/20 flex items-center justify-center flex-shrink-0 group-hover:border-white/30 transition-all duration-250 ease-[cubic-bezier(0.4,0,0.2,1)]">
                                        {v.icon}
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-white uppercase tracking-wider mb-3">{v.title}</h3>
                                        <p className="text-cielo-muted font-light text-sm leading-relaxed">{v.desc}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>


            {/* ═══════════════════════════════════════════
                PROPUESTA DE VALOR — Llave en mano
            ═══════════════════════════════════════════ */}
            <section className="py-24 bg-cielo-sec/20 border-t border-cielo-muted/5">
                <div className="container mx-auto px-6 max-w-6xl">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <span className="text-[10px] uppercase tracking-[0.3em] text-cielo-muted/50 mb-4 block">Nuestra propuesta</span>
                            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight uppercase leading-tight mb-6">
                                Solución<br />llave en mano
                            </h2>
                            <p className="text-cielo-muted font-light leading-relaxed mb-4">
                                Desde el suministro de placas y perfiles hasta la ejecución en obra con instaladores profesionales,
                                todo gestionado digitalmente para garantizar precisión en tiempos y costos.
                            </p>
                            <p className="text-cielo-muted font-light leading-relaxed mb-8">
                                Nuestro PVC no se pudre, no se mancha y no genera hongos. Es la solución definitiva
                                a la humedad de Santa Cruz.
                            </p>
                            <Link to="/contact"
                                className="text-xs uppercase tracking-widest text-white border-b border-cielo-muted/30 pb-1 hover:border-white transition-colors">
                                Solicitar información →
                            </Link>
                        </div>
                        <div className="h-80 md:h-96">
                            <ImgPlaceholder w="2" h="2" label="Instalación PVC" />
                        </div>
                    </div>
                </div>
            </section>


            {/* ═══════════════════════════════════════════
                CIFRA / IMPACTO — Banner
            ═══════════════════════════════════════════ */}
            <section className="relative h-[50vh] min-h-[360px] flex items-center justify-center border-t border-cielo-muted/5 overflow-hidden">
                <div className="absolute inset-0">
                    <ImgPlaceholder w="16" h="9" label="Obra terminada panorámica" />
                </div>
                <div className="absolute inset-0 bg-cielo-main/75" />
                <div className="relative z-10 text-center px-6 max-w-3xl">
                    <h2 className="text-4xl md:text-7xl font-black text-white tracking-tighter uppercase leading-[0.9] mb-6">
                        Construyendo<br />el futuro
                    </h2>
                    <p className="text-cielo-muted font-light text-lg mb-8">
                        Materiales de construcción de alta calidad. Desde Santa Cruz para toda Bolivia.
                    </p>
                    <div className="flex justify-center gap-8 md:gap-16">
                        {[
                            { num: "500+", label: "Proyectos" },
                            { num: "10+", label: "Años" },
                            { num: "Récord", label: "Instalación" },
                        ].map((stat, i) => (
                            <div key={i} className="text-center">
                                <div className="text-3xl md:text-4xl font-black text-white">{stat.num}</div>
                                <div className="text-[10px] uppercase tracking-widest text-cielo-muted/60 mt-1">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>


            {/* ═══════════════════════════════════════════
                PARA QUIÉNES TRABAJAMOS — 3 segmentos
            ═══════════════════════════════════════════ */}
            <section className="py-24 bg-cielo-main border-t border-cielo-muted/5">
                <div className="container mx-auto px-6 max-w-6xl">
                    <div className="text-center mb-16">
                        <span className="text-[10px] uppercase tracking-[0.3em] text-cielo-muted/50 mb-4 block">Segmentos</span>
                        <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight uppercase">
                            Para quiénes trabajamos
                        </h2>
                    </div>
                    <div className="grid md:grid-cols-3 gap-px bg-cielo-muted/10">
                        {segmentos.map((seg, i) => (
                            <div key={i} className="bg-cielo-main p-6 group hover:bg-cielo-sec/40 transition-all duration-250 ease-[cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-0.5">
                                <div className="h-48 mb-5">
                                    <ImgPlaceholder w="3" h="2" label={seg.title} />
                                </div>
                                <h4 className="text-lg font-bold text-white uppercase tracking-wider mb-2">{seg.title}</h4>
                                <p className="text-cielo-muted text-sm font-light leading-relaxed">{seg.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>


            {/* ═══════════════════════════════════════════
                QUIÉNES SOMOS
            ═══════════════════════════════════════════ */}
            <section className="py-24 bg-cielo-sec/20 border-t border-cielo-muted/5">
                <div className="container mx-auto px-6 max-w-6xl">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="h-80 md:h-[28rem] order-2 md:order-1">
                            <ImgPlaceholder w="3" h="4" label="Equipo VECTRA" />
                        </div>
                        <div className="order-1 md:order-2">
                            <span className="text-[10px] uppercase tracking-[0.3em] text-cielo-muted/50 mb-4 block">Nosotros</span>
                            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight uppercase leading-tight mb-6">
                                Quiénes somos
                            </h2>
                            <p className="text-cielo-muted font-light leading-relaxed mb-4">
                                <strong className="text-white font-semibold">VECTRA</strong> es una empresa cruceña especializada en acabados.
                                Nos especializamos exclusivamente en la venta e instalación certificada de sistemas de cielo falso de PVC,
                                un material diseñado para resistir lo que el yeso no puede.
                            </p>
                            <p className="text-cielo-muted font-light leading-relaxed mb-8">
                                Nuestro compromiso es ofrecer construcción en seco que elimina escombros y acelera la entrega de tu obra,
                                con superficies de fácil limpieza y alta durabilidad.
                            </p>
                            <Link to="/about"
                                className="text-xs uppercase tracking-widest text-white border-b border-cielo-muted/30 pb-1 hover:border-white transition-colors">
                                Conocer más →
                            </Link>
                        </div>
                    </div>
                </div>
            </section>


            {/* ═══════════════════════════════════════════
                CTA FINAL
            ═══════════════════════════════════════════ */}
            <section className="py-20 bg-cielo-main border-t border-cielo-muted/5 text-center">
                <div className="container mx-auto px-6 max-w-2xl">
                    <h3 className="text-2xl md:text-4xl font-bold text-white uppercase tracking-tight mb-4">
                        ¿Listo para transformar tu espacio?
                    </h3>
                    <p className="text-cielo-muted font-light mb-8">
                        Instalamos en tiempo récord. Sin escombros. Sin pintura. Sin preocupaciones.
                    </p>
                    <div className="flex justify-center gap-4">
                        <Link to="/contact">
                            <ShinyButton className="bg-cielo-sec border border-cielo-muted/20 text-white hover:bg-cielo-sec/80 rounded-none uppercase tracking-widest text-xs px-8 py-3">
                                Contactar Ahora
                            </ShinyButton>
                        </Link>
                        <button
                            className="border border-cielo-muted/20 text-cielo-muted hover:text-white hover:border-white px-8 py-3 uppercase tracking-widest text-xs font-light transition-colors"
                            onClick={() => window.open('https://wa.me/59170000000', '_blank')}
                        >
                            WhatsApp Directo
                        </button>
                    </div>
                </div>
            </section>


        </div>
    );
}


/* ─── DATA ─── */

const ventajas = [
    {
        title: "Inmune a la Humedad",
        desc: "A diferencia del yeso, nuestro PVC no se pudre, no se mancha y no genera hongos. Ideal para el clima tropical de Santa Cruz.",
        icon: <Droplets className="w-6 h-6 text-cielo-muted group-hover:text-white transition-colors" />,
    },
    {
        title: "Aislamiento Térmico",
        desc: "Mejora la inercia térmica de los ambientes, reduciendo el consumo de aire acondicionado en verano.",
        icon: <Thermometer className="w-6 h-6 text-cielo-muted group-hover:text-white transition-colors" />,
    },
    {
        title: "Instalación Limpia",
        desc: "Construcción en seco que elimina escombros y acelera la entrega de tu obra. Sin pintura, sin polvo.",
        icon: <Hammer className="w-6 h-6 text-cielo-muted group-hover:text-white transition-colors" />,
    },
    {
        title: "Mantenimiento Cero",
        desc: "Superficies de fácil limpieza y alta durabilidad eléctrica y térmica. Sin mantenimiento a largo plazo.",
        icon: <Sparkles className="w-6 h-6 text-cielo-muted group-hover:text-white transition-colors" />,
    },
];

const segmentos = [
    {
        title: "Hogares",
        desc: "Remodelaciones rápidas en baños, cocinas y dormitorios. Transformá tu espacio en días, no semanas.",
    },
    {
        title: "Constructoras",
        desc: "Entrega masiva de departamentos con estándares técnicos globales tipo Knauf. Escala sin comprometer calidad.",
    },
    {
        title: "Comercio",
        desc: "Oficinas, almacenes y hospitales que requieren higiene y rapidez. Instalamos en tiempo récord.",
    },
];
