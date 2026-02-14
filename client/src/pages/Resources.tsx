import { PageHero } from "../components/ui/PageHero";
import { FileText, Download, Search, FileCode, Layers } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

// ─── MOCK DATABASE DE ARCHIVOS ───
const allFiles = [
    // Catálogos
    { id: 1, name: "Catálogo General VECTRA 2024", type: "PDF", size: "15.4 MB", category: "Catálogos", date: "2024-01-15" },
    { id: 2, name: "Muestrario de Colores PVC", type: "PDF", size: "3.2 MB", category: "Catálogos", date: "2023-11-20" },

    // Fichas Técnicas (PVC)
    { id: 3, name: "Ficha Técnica Placa PVC 7mm", type: "PDF", size: "850 KB", category: "Fichas Técnicas", date: "2023-10-05" },
    { id: 4, name: "Ficha Técnica Placa PVC 10mm Texturizado", type: "PDF", size: "920 KB", category: "Fichas Técnicas", date: "2023-10-05" },
    { id: 5, name: "Certificado Ignífugo INTN (Plasbil)", type: "PDF", size: "1.1 MB", category: "Certificados", date: "2022-08-12" },

    // Fichas Técnicas (Drywall)
    { id: 6, name: "Ficha Técnica Placa Yeso ST Knauf", type: "PDF", size: "2.1 MB", category: "Fichas Técnicas", date: "2023-05-18" },
    { id: 7, name: "Ficha Técnica Placa RH (Verde) Resistente Humedad", type: "PDF", size: "1.9 MB", category: "Fichas Técnicas", date: "2023-05-18" },
    { id: 8, name: "Manual de Instalación Tabiquería Knauf", type: "PDF", size: "12.5 MB", category: "Manuales", date: "2021-03-10" },

    // Perfilería & Estructura
    { id: 9, name: "Ficha Técnica Perfil F47", type: "PDF", size: "600 KB", category: "Fichas Técnicas", date: "2023-02-01" },
    { id: 10, name: "Certificado Calidad Acero Galvanizado Z275", type: "PDF", size: "1.5 MB", category: "Certificados", date: "2023-01-15" },
    { id: 11, name: "Detalle Constructivo Cielo Raso (Corte)", type: "DWG", size: "450 KB", category: "Planos CAD", date: "2024-01-05" },
    { id: 12, name: "Detalle Encuentro Muro-Cielo", type: "DWG", size: "320 KB", category: "Planos CAD", date: "2024-01-05" },

    // Otros
    { id: 13, name: "Lista de Precios Mayorista (Referencial)", type: "XLSX", size: "45 KB", category: "Comercial", date: "2024-02-01" },
    { id: 14, name: "Formulario de Solicitud de Crédito", type: "PDF", size: "120 KB", category: "Comercial", date: "2020-11-15" },
];

const categories = ["Todos", "Catálogos", "Fichas Técnicas", "Manuales", "Certificados", "Planos CAD", "Comercial"];

export function Resources() {
    const [selectedCategory, setSelectedCategory] = useState("Todos");
    const [searchQuery, setSearchQuery] = useState("");

    // Filter Logic
    const filteredFiles = allFiles.filter(file => {
        const matchesCategory = selectedCategory === "Todos" || file.category === selectedCategory;
        const matchesSearch = file.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    // Helper for icons based on type
    const getFileIcon = (type: string) => {
        switch (type) {
            case "DWG": return <Layers className="w-5 h-5 text-blue-400" />;
            case "XLSX": return <FileText className="w-5 h-5 text-green-400" />;
            default: return <FileText className="w-5 h-5 text-red-400" />; // PDF usually red
        }
    };

    return (
        <div className="bg-cielo-main min-h-screen text-white">
            <PageHero variant="dotmatrix" label="DOC — Repositorio Técnico">
                <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-[0.9] mb-6">
                    Centro de<br />
                    <span className="text-white">Descargas</span>
                </h1>
                <p className="text-cielo-muted font-light max-w-xl text-lg leading-relaxed mix-blend-plus-lighter opacity-90">
                    Acceso directo a toda nuestra documentación técnica, certificados de calidad y detalles constructivos para sus proyectos.
                </p>
            </PageHero>

            <div className="container mx-auto px-6 max-w-6xl py-12 md:py-24">

                {/* ── Controls: Search & Filter Tabs ── */}
                <div className="mb-12 space-y-8">

                    {/* Search Bar */}
                    <div className="relative max-w-md">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                        <input
                            type="text"
                            placeholder="BUSCAR DOCUMENTO..."
                            className="w-full bg-[#0a0a0a] border border-white/10 pl-12 pr-4 py-4 text-sm text-white focus:border-cielo-sec/50 focus:outline-none transition-colors placeholder:text-white/20 uppercase tracking-widest font-bold"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    {/* Category Tabs (Scrollable on mobile) */}
                    <div className="flex flex-wrap gap-2 border-b border-white/10 pb-4">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={cn(
                                    "px-4 py-2 text-[10px] uppercase font-bold tracking-widest transition-all rounded-sm border",
                                    selectedCategory === cat
                                        ? "bg-white text-black border-white"
                                        : "bg-transparent text-white/50 border-transparent hover:text-white hover:bg-white/5"
                                )}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* ── File Grid ── */}
                <div className="grid md:grid-cols-2 gap-4">
                    {filteredFiles.map(file => (
                        <div key={file.id} className="group flex items-center justify-between p-6 bg-[#0a0a0a] border border-white/5 hover:border-cielo-sec/40 transition-all hover:bg-white/[0.02]">

                            {/* File Info */}
                            <div className="flex items-start gap-4">
                                <div className="mt-1 p-3 bg-white/5 rounded-full group-hover:bg-white/10 transition-colors">
                                    {getFileIcon(file.type)}
                                </div>
                                <div>
                                    <h3 className="text-sm font-bold text-white uppercase tracking-wide leading-tight mb-1 group-hover:text-cielo-sec transition-colors cursor-pointer">
                                        {file.name}
                                    </h3>
                                    <div className="flex items-center gap-3 text-[10px] text-white/40 font-mono">
                                        <span className="bg-white/5 px-1.5 py-0.5 rounded">{file.type}</span>
                                        <span>{file.size}</span>
                                        <span className="hidden sm:inline">• {file.category}</span>
                                        <span className="hidden sm:inline">• {file.date}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Action */}
                            <button className="p-3 text-white/20 hover:text-cielo-sec transition-colors" title="Descargar">
                                <Download className="w-5 h-5" />
                            </button>

                        </div>
                    ))}
                </div>

                {/* Empty State */}
                {filteredFiles.length === 0 && (
                    <div className="py-24 text-center border border-dashed border-white/10 opacity-50">
                        <FileCode className="w-12 h-12 mx-auto mb-4 text-white/20" />
                        <p className="text-white/40 text-sm uppercase tracking-widest">No se encontraron documentos.</p>
                    </div>
                )}

            </div>
        </div>
    );
}
