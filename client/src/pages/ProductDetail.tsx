import { useParams, Link } from "react-router-dom";
import { Check, FileText, Download, ArrowLeft, Building2, ShieldCheck, Ruler, Home, Droplets, Award, BadgeCheck, Layers, Maximize2 } from "lucide-react";

// Helper icon
const buildIcon = Building2;

// ─── MOCK DATA (Simulando Base de Datos) ───
const productsDB: Record<string, any> = {
    // PVC
    "1": {
        id: "1",
        name: "Placa PVC 7mm Blanco Mate",
        brand: "PLASBIL",
        category: "Cielo Falso PVC",
        description: "Revestimiento de PVC rígido de alto impacto con acabado mate. Ideal para ambientes residenciales que buscan sobriedad y limpieza visual. Su estructura alveolar garantiza aislamiento térmico y acústico superior.",
        features: [
            "Espesor calibrado de 7mm (Alta rigidez)",
            "Autoextinguible (No propaga llama)",
            "Inmune a termitas y hongos",
            "Cero mantenimiento (No requiere pintura)"
        ],
        specs: {
            largo: "3.00m / 4.00m / 6.00m",
            ancho: "200mm (20cm)",
            espesor: "7mm",
            paquete: "12m² (20 piezas de 3m)"
        },
        downloads: [
            { name: "Ficha Técnica PVC Plasbil", size: "1.2 MB", type: "PDF" },
            { name: "Certificado Ignífugo INTN", size: "850 KB", type: "PDF" },
            { name: "Manual de Instalación", size: "2.5 MB", type: "PDF" }
        ],
        applications: [
            { label: "Residencial", icon: Home },
            { label: "Comercial", icon: Building2 },
            { label: "Baños/Cocinas", icon: Droplets }
        ],
        certifications: ["ISO 9001", "IBNORCA", "Ignífugo Clase A"]
    },
    "2": {
        id: "2",
        name: "Placa PVC 8mm Blanco Brillante",
        brand: "PLASBIL",
        category: "Cielo Falso PVC",
        description: "Placa premium con acabado brillante (Laccado) que maximiza la luminosidad de los ambientes. 8mm de espesor para mayor resistencia estructural y luces más amplias entre apoyos.",
        features: ["Acabado Super Brillo", "Fácil limpieza", "Reflexión lumínica 90%"],
        specs: { largo: "6.00m", ancho: "200mm", espesor: "8mm" },
        downloads: [{ name: "Ficha Técnica Plasbil Brillo", size: "1 MB", type: "PDF" }],
        applications: [{ label: "oficinas", icon: Building2 }]
    },
    // DRYWALL
    "6": {
        id: "6",
        name: "Placa Yeso ST 1/2\" (Standard)",
        brand: "KNAUF",
        category: "Drywall",
        description: "Placa de yeso laminado estándar para construcción en seco en interiores. Compuesta por un alma de yeso bi-hidratado revestida en cartón de celulosa especial de alta resistencia.",
        features: [
            "Superficie lista para pintar o empapelar",
            "Fácil de cortar y atornillar",
            "Regula la humedad ambiente",
            "Aislamiento acústico eficaz"
        ],
        specs: {
            largo: "2.40m / 2.44m",
            ancho: "1.20m / 1.22m",
            espesor: "12.5mm (1/2\")",
            peso: "8.5 kg/m² aprox."
        },
        downloads: [
            { name: "Ficha Técnica Placa ST", size: "900 KB", type: "PDF" },
            { name: "Certificado de Calidad", size: "500 KB", type: "PDF" }
        ],
        applications: [
            { label: "Tabiques", icon: Layers },
            { label: "Cielos Rasos", icon: Maximize2 },
            { label: "Revestimientos", icon: Home }
        ]
    },
    // PERFILERIA
    "11": {
        id: "11",
        name: "Solera 70mm Galvanizada",
        brand: "VECTRA",
        category: "Perfilería Metálica",
        description: "Perfil de acero galvanizado tipo U, utilizado como guía superior e inferior en tabiques de Drywall. Fabricado con acero Z275 certificado para máxima resistencia a la corrosión.",
        features: ["Galvanizado Z275", "Espesor 0.45mm", "Norma ASTM C645", "Moleteado antideslizante"],
        specs: { largo: "2.44m", ancho: "70mm", calibre: "26" },
        downloads: [{ name: "Ficha Técnica Perfiles", size: "1 MB", type: "PDF" }],
        applications: [{ label: "Tabiques", icon: Layers }]
    },
    "12": {
        id: "12",
        name: "Montante 69mm Galvanizado",
        brand: "VECTRA",
        category: "Perfilería Metálica",
        description: "Perfil C estructural para tabiques. Troquelado cada 60cm para paso de instalaciones.",
        features: ["Galvanizado Z275", "Troqueles pasacables", "Alta capacidad de carga"],
        specs: { largo: "2.44m / 3.00m", ancho: "69mm", alas: "35mm" },
        downloads: [{ name: "Manual Instalación Tabiques", size: "2 MB", type: "PDF" }],
        applications: [{ label: "Tabiques", icon: Layers }]
    },
    // FALLBACK Default
    "default": {
        id: "0",
        name: "Producto de Catálogo",
        brand: "VECTRA",
        category: "Materiales",
        description: "Material de construcción de alta calidad disponible en stock. Para especificaciones detalladas, por favor contacte a nuestro departamento técnico.",
        features: ["Calidad Certificada", "Disponibilidad Inmediata", "Garantía VECTRA"],
        specs: { unidad: "Pieza / Metro" },
        downloads: [{ name: "Catálogo General 2024", size: "5 MB", type: "PDF" }],
        applications: [{ label: "Obra Seca", icon: buildIcon }]
    }
};

export function ProductDetail() {
    const { id } = useParams();

    // Logic: Find product, or fallback to default if ID is valid but not in mock DB
    let product = productsDB[id || ""];

    // If not found in DB but ID exists (simulating full catalog), use default template
    if (!product && id) {
        product = { ...productsDB["default"], name: `Producto SKU-${id}`, description: `Descripción técnica para el producto ${id}. Este ítem es parte de nuestro inventario regular.` };
    }

    if (!product) {
        return (
            <div className="min-h-screen bg-cielo-main flex flex-col items-center justify-center text-white">
                <h2 className="text-2xl font-bold mb-4">Producto no encontrado</h2>
                <Link to="/catalog" className="underline text-cielo-sec">Volver al Catálogo</Link>
            </div>
        );
    }

    return (
        <div className="bg-cielo-main min-h-screen text-white pt-32 pb-20"> {/* PT-32 para navbar */}

            <div className="container mx-auto px-6 max-w-6xl">

                {/* ── Breadcrumb / Back ── */}
                <Link to="/catalog" className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-cielo-muted hover:text-white mb-8 transition-colors">
                    <ArrowLeft className="w-3 h-3" /> Volver al Catálogo
                </Link>

                <div className="grid md:grid-cols-2 gap-12 items-start">

                    {/* ── Col 1: Image ── */}
                    <div className="relative md:sticky md:top-32">
                        <div className="aspect-square bg-[#0a0a0a] border border-white/10 flex items-center justify-center relative overflow-hidden group">
                            <div className="absolute inset-0 bg-gradient-to-tr from-cielo-sec/10 to-transparent opacity-30" />
                            {/* Visual Placeholder */}
                            <span className="text-8xl md:text-9xl font-black text-white/5 uppercase tracking-tighter select-none">
                                {product.brand.substring(0, 2)}
                            </span>
                            {/* Brand Badge */}
                            <span className="absolute top-4 left-4 bg-white text-black px-3 py-1 text-[10px] font-bold uppercase tracking-widest">
                                {product.brand}
                            </span>
                        </div>

                        {/* Application Icons (Small) */}
                        <div className="mt-6">
                            <h3 className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-3">
                                Usos Recomendados
                            </h3>
                            <div className="flex gap-3">
                                {product.applications.map((app: any, idx: number) => (
                                    <div key={idx} className="flex flex-col items-center text-center gap-2 bg-[#0a0a0a] p-3 border border-white/5 min-w-[80px]">
                                        <app.icon className="w-5 h-5 text-cielo-sec" />
                                        <span className="text-[9px] uppercase font-bold text-white/60 leading-tight">{app.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* ── Col 2: Info Directa ── */}
                    <div>
                        <span className="text-cielo-sec text-[10px] font-bold uppercase tracking-[0.2em] mb-2 block">
                            {product.category}
                        </span>
                        <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tighter leading-[0.9] text-white mb-6">
                            {product.name}
                        </h1>

                        <p className="text-cielo-muted text-base leading-relaxed mb-8 font-light border-l-2 border-white/10 pl-6">
                            {product.description}
                        </p>

                        {/* Features List (Compact) */}
                        <div className="mb-10">
                            <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-4 flex items-center gap-2">
                                <ShieldCheck className="w-4 h-4" /> Ventajas
                            </h3>
                            <ul className="space-y-2">
                                {product.features.map((feature: string, idx: number) => (
                                    <li key={idx} className="flex items-start gap-3 text-sm text-gray-300">
                                        <Check className="w-4 h-4 text-cielo-sec mt-0.5 shrink-0" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Specs Table (Compact) */}
                        <div className="mb-10 block bg-[#0a0a0a] border border-white/5 p-6">
                            <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-4 flex items-center gap-2">
                                <Ruler className="w-4 h-4" /> Ficha Técnica
                            </h3>
                            <div className="grid grid-cols-2 gap-y-4 text-sm divide-y divide-white/5">
                                {Object.entries(product.specs).map(([key, value]) => (
                                    <div key={key} className="pt-2">
                                        <span className="block text-[10px] text-white/40 uppercase mb-0.5">{key}</span>
                                        <span className="block text-white font-medium">{String(value)}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Downloads Buttons */}
                        <div className="space-y-3">
                            {product.downloads.map((file: any, idx: number) => (
                                <button key={idx} className="w-full flex items-center justify-between bg-cielo-sec text-white p-4 hover:bg-white hover:text-black transition-colors group text-left">
                                    <div className="flex items-center gap-3">
                                        <FileText className="w-5 h-5 flex-shrink-0" />
                                        <div>
                                            <span className="block text-xs font-bold uppercase tracking-wide leading-tight">{file.name}</span>
                                            <span className="text-[10px] opacity-70 group-hover:opacity-100">{file.type} • {file.size}</span>
                                        </div>
                                    </div>
                                    <Download className="w-4 h-4 opacity-50 group-hover:opacity-100" />
                                </button>
                            ))}
                        </div>

                        {/* Certifications (New Block) */}
                        <div className="mt-8 pt-8 border-t border-white/10">
                            <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-4 flex items-center gap-2">
                                <BadgeCheck className="w-4 h-4 text-cielo-sec" /> Certificaciones
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {(product.certifications || ["Garantía VECTRA", "ISO 9001 Manufacturer"]).map((cert: string, idx: number) => (
                                    <span key={idx} className="bg-white/5 border border-white/10 px-3 py-1 text-[10px] font-bold text-white uppercase tracking-wide rounded-sm flex items-center gap-2">
                                        <Award className="w-3 h-3 text-cielo-sec" />
                                        {cert}
                                    </span>
                                ))}
                            </div>
                        </div>

                    </div>

                </div>
            </div>

            {/* ── Technical Support removed (moved to /warranty) ── */}
        </div>
    );
}
