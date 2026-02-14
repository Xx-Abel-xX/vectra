import { Link } from "react-router-dom";
import { Search, Filter } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

// ─── DATOS DE PRODUCTOS (Mock) ───
const allProducts = [
    // PVC
    { id: 1, name: "Placa PVC 7mm Blanco Mate", category: "PVC", brand: "PLASBIL", desc: "Acabado clásico y sobrio para interiores." },
    { id: 2, name: "Placa PVC 8mm Blanco Brillante", category: "PVC", brand: "PLASBIL", desc: "Máxima luminosidad y fácil limpieza." },
    { id: 3, name: "Placa PVC 10mm Madera Nogal", category: "PVC", brand: "PLASBIL", desc: "Calidez de la madera con resistencia del PVC." },
    { id: 4, name: "Placa PVC 10mm Texturizado", category: "PVC", brand: "PLASBIL", desc: "Diseño moderno con relieve táctil." },
    { id: 5, name: "Cornisa PVC Tipo U 25mm", category: "Accesorios", brand: "TIGRE", desc: "Remate perimetral para acabados perfectos." },

    // Drywall
    { id: 6, name: "Placa Yeso ST 1/2\" (Standard)", category: "Drywall", brand: "KNAUF", desc: "La solución estándar para tabiques y cielos." },
    { id: 7, name: "Placa Yeso RH 1/2\" (Verde)", category: "Drywall", brand: "DURLOCK", desc: "Resistente a la humedad para baños y cocinas." },
    { id: 8, name: "Placa Yeso RF 1/2\" (Roja)", category: "Drywall", brand: "DURLOCK", desc: "Resistente al fuego para zonas de riesgo." },
    { id: 9, name: "Masilla Lista para Usar 28kg", category: "Drywall", brand: "KNAUF", desc: "Acabado liso y lijado fácil." },
    { id: 10, name: "Cinta de Papel Microperforada", category: "Drywall", brand: "KNAUF", desc: "Refuerzo invisible para juntas." },

    // Perfilería
    { id: 11, name: "Solera 70mm Galvanizada", category: "Perfilería", brand: "VECTRA", desc: "Guía inferior/superior estructural." },
    { id: 12, name: "Montante 69mm Galvanizado", category: "Perfilería", brand: "VECTRA", desc: "Parante vertical con troqueles de servicio." },
    { id: 13, name: "Perfil F47 Cielo Falso", category: "Perfilería", brand: "VECTRA", desc: "Maestra para cielos suspendidos." },
    { id: 14, name: "Angular 25x25mm", category: "Perfilería", brand: "VECTRA", desc: "Perímetro para soporte de cielos." },
    { id: 15, name: "Tornillo T1 Punta Aguja", category: "Accesorios", brand: "GENERIC", desc: "Fijación metal-metal de alta resistencia." }
];

const categories = ["Todos", "PVC", "Drywall", "Perfilería", "Accesorios"];

export function Catalog() {
    const [selectedCategory, setSelectedCategory] = useState("Todos");
    const [searchQuery, setSearchQuery] = useState("");

    const filteredProducts = allProducts.filter(product => {
        const matchesCategory = selectedCategory === "Todos" || product.category === selectedCategory;
        const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="bg-cielo-main min-h-screen text-white pt-32 pb-20"> {/* PT-32 para compensar el Navbar fijo */}

            <div className="container mx-auto px-6 max-w-7xl">

                {/* ── Header Simple ── */}
                <div className="mb-12 border-b border-white/10 pb-8">
                    <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tighter mb-4 text-white">
                        Catálogo Técnico
                    </h1>
                    <p className="text-cielo-muted font-light max-w-2xl">
                        Explora nuestra línea completa de materiales para construcción en seco.
                    </p>
                </div>

                <div className="flex flex-col md:flex-row gap-8">

                    {/* ── Sidebar Filters ── */}
                    <aside className="w-full md:w-64 space-y-8 flex-shrink-0">

                        {/* Search */}
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                            <input
                                type="text"
                                placeholder="Buscar material..."
                                className="w-full bg-[#0a0a0a] border border-white/10 pl-10 pr-4 py-3 text-sm text-white focus:border-cielo-sec/50 focus:outline-none transition-colors placeholder:text-white/20 uppercase tracking-wide"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>

                        {/* Categories List */}
                        <div>
                            <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-4 flex items-center gap-2">
                                <Filter className="w-3 h-3" /> Categorías
                            </h3>
                            <div className="space-y-1">
                                {categories.map(cat => (
                                    <button
                                        key={cat}
                                        onClick={() => setSelectedCategory(cat)}
                                        className={cn(
                                            "w-full text-left px-4 py-2 text-sm uppercase tracking-wider transition-all border-l-2",
                                            selectedCategory === cat
                                                ? "border-cielo-sec text-white bg-white/5 font-bold"
                                                : "border-transparent text-gray-500 hover:text-white hover:bg-white/5"
                                        )}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </aside>

                    {/* ── Products Grid ── */}
                    <div className="flex-1">
                        <div className="flex justify-between items-center mb-6">
                            <span className="text-xs text-gray-500 uppercase tracking-widest">
                                Mostrando {filteredProducts.length} resultados
                            </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
                            {filteredProducts.map(product => (
                                <Link to={`/catalog/${product.id}`} key={product.id} className="group flex flex-col">
                                    {/* Image Minimalist */}
                                    <div className="relative aspect-square bg-[#0a0a0a] border border-white/10 overflow-hidden mb-4 group-hover:border-cielo-sec/50 transition-colors">
                                        <div className="absolute inset-0 flex items-center justify-center text-white/5 font-black text-4xl uppercase tracking-tighter group-hover:bg-white/5 transition-colors">
                                            {product.brand.substring(0, 2)}
                                        </div>
                                        {/* Brand Tag */}
                                        <div className="absolute top-2 left-2">
                                            <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">
                                                {product.category}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Content minimal: Name + Short Desc Only */}
                                    <div className="flex flex-col gap-1">
                                        <h3 className="text-sm font-bold text-white uppercase tracking-wide leading-tight group-hover:text-cielo-sec transition-colors line-clamp-2">
                                            {product.name}
                                        </h3>
                                        <p className="text-[11px] text-cielo-muted font-light leading-relaxed line-clamp-2">
                                            {product.desc}
                                        </p>
                                    </div>
                                </Link>
                            ))}
                        </div>

                        {filteredProducts.length === 0 && (
                            <div className="py-24 text-center border border-dashed border-white/10">
                                <p className="text-gray-500">No hay productos que coincidan.</p>
                                <button
                                    onClick={() => setSelectedCategory("Todos")}
                                    className="text-cielo-sec text-sm mt-2 hover:underline"
                                >
                                    Ver todo
                                </button>
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
}
