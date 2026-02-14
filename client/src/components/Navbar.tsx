import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, ArrowRight, Menu, X } from "lucide-react";
import { VectraLogo } from "./ui/VectraLogo";
import { cn } from "@/lib/utils";

/* ─── Placeholder de Imagen Grande ─── */
function MenuImagePlaceholder({ label }: { label: string }) {
    return (
        <div className="w-full h-full min-h-[320px] bg-cielo-sec/5 border border-white/5 flex flex-col items-center justify-center gap-3 select-none relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-cielo-sec/10 to-transparent opacity-50" />

            {/* Geometric decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-cielo-sec/10 blur-[50px] rounded-full" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 blur-[40px] rounded-full" />

            <span className="text-white/20 text-xs font-mono tracking-widest relative z-10 border border-white/10 px-2 py-1">IMG 16:9</span>
            <span className="text-white text-2xl uppercase tracking-[0.2em] relative z-10 font-bold transition-colors duration-300">{label}</span>
        </div>
    );
}

/* ─── MenuItem: Estático, solo color y flecha suave ─── */
const MenuItem = ({ to, children, onClick }: { to: string, children: React.ReactNode, onClick?: () => void }) => (
    <li>
        <Link
            to={to}
            onClick={onClick}
            className="group flex items-center justify-between text-base font-normal text-white/60 hover:text-white transition-colors duration-200 py-1"
        >
            <span>{children}</span>
            <ArrowRight className="w-4 h-4 text-cielo-sec opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 ease-out" />
        </Link>
    </li>
);

/* ─── TIPOS ─── */
type NavItem = {
    label: string;
    path?: string;
    id?: string;
    gridCols?: string;
    content?: React.ReactNode;
    dropdown: boolean;
    mobileLinks?: { label: string, path: string }[];
};

export function Navbar() {
    const [activeMenu, setActiveMenu] = useState<string | null>(null);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();
    const navRef = useRef<HTMLElement>(null);

    // Close menu when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (navRef.current && !navRef.current.contains(event.target as Node)) {
                setActiveMenu(null);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Close menu on route change
    useEffect(() => {
        setActiveMenu(null);
        setIsMobileOpen(false);
    }, [location]);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const toggleMenu = (menuName: string) => {
        if (activeMenu === menuName) {
            setActiveMenu(null);
        } else {
            setActiveMenu(menuName);
        }
    };

    const navStructure: NavItem[] = [
        {
            label: "Empresa",
            id: "empresa",
            dropdown: true,
            gridCols: "grid-cols-4",
            mobileLinks: [
                { label: "Quiénes Somos", path: "/about" },
                { label: "Nuestra Historia", path: "/history" },
                { label: "Proveedores", path: "/suppliers" },
                { label: "Garantía & Calidad", path: "/warranty" }
            ],
            content: (
                <>
                    <div className="col-span-1 space-y-8 py-2">
                        <div>
                            <span className="text-[10px] font-bold text-cielo-sec uppercase tracking-[0.25em] mb-6 block">
                                Institucional
                            </span>
                            <ul className="space-y-3">
                                <MenuItem to="/about">Quiénes Somos</MenuItem>
                                <MenuItem to="/history">Nuestra Historia</MenuItem>
                            </ul>
                        </div>
                    </div>

                    <div className="col-span-1 space-y-8 py-2">
                        <div>
                            <span className="text-[10px] font-bold text-cielo-sec uppercase tracking-[0.25em] mb-6 block">
                                Alcance
                            </span>
                            <ul className="space-y-3">
                                <MenuItem to="/suppliers">Proveedores</MenuItem>
                                <MenuItem to="/warranty">Garantía & Calidad</MenuItem>
                            </ul>
                        </div>
                    </div>

                    <div className="hidden md:block col-span-2 pl-12 border-l border-white/5">
                        <MenuImagePlaceholder label="El Equipo VECTRA" />
                    </div>
                </>
            )
        },
        {
            label: "Soluciones",
            id: "soluciones",
            dropdown: true,
            gridCols: "grid-cols-4",
            mobileLinks: [
                { label: "Catálogo Completo", path: "/catalog" },
                { label: "Sistemas Constructivos", path: "/systems" },
                { label: "Fichas Técnicas", path: "/resources" }
            ],
            content: (
                <>
                    <div className="col-span-1 space-y-8 py-2">
                        <div>
                            <span className="text-[10px] font-bold text-cielo-sec uppercase tracking-[0.25em] mb-6 block">
                                Productos
                            </span>
                            <ul className="space-y-3">
                                <MenuItem to="/catalog">Ver Catálogo Completo</MenuItem>
                            </ul>
                        </div>
                    </div>

                    <div className="col-span-1 space-y-8 py-2">
                        <div>
                            <span className="text-[10px] font-bold text-cielo-sec uppercase tracking-[0.25em] mb-6 block">
                                Técnico
                            </span>
                            <ul className="space-y-3">
                                <MenuItem to="/systems">Sistemas Constructivos</MenuItem>
                                <MenuItem to="/resources">Fichas Técnicas</MenuItem>
                            </ul>
                        </div>
                    </div>

                    <div className="hidden md:block col-span-2 pl-12 border-l border-white/5">
                        <MenuImagePlaceholder label="Sistemas Instalados" />
                    </div>
                </>
            )
        },
        {
            label: "Contacto",
            path: "/contact",
            id: "contact",
            dropdown: false
        }
    ];

    return (
        <nav
            ref={navRef}
            className={cn(
                "fixed top-0 w-full z-50 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                scrolled || activeMenu || isMobileOpen
                    ? "bg-[#050505] border-b border-white/5 shadow-2xl shadow-black/50"
                    : "bg-transparent border-b border-transparent"
            )}
        >
            <div className="container mx-auto px-6 h-20 flex items-center justify-between relative z-50">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-3 group relative z-50" onClick={() => setIsMobileOpen(false)}>
                    <VectraLogo size={32} className="group-hover:opacity-80 transition-opacity" />
                    <span className="text-sm font-bold tracking-[0.2em] text-white uppercase group-hover:text-cielo-sec transition-colors">Vectra</span>
                </Link>

                {/* Desktop Menu - Centered */}
                <div className="hidden md:flex items-center gap-12 absolute left-1/2 -translate-x-1/2 h-full">
                    {navStructure.map((item) => (
                        <div key={item.id || item.label} className="h-full flex items-center">
                            {item.dropdown ? (
                                <button
                                    onClick={() => toggleMenu(item.id!)}
                                    className={cn(
                                        "flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-medium transition-colors py-2 outline-none",
                                        activeMenu === item.id ? "text-white" : "text-white/50 hover:text-white"
                                    )}
                                >
                                    {item.label}
                                    <ChevronDown
                                        size={10}
                                        className={cn(
                                            "transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] text-cielo-sec",
                                            activeMenu === item.id ? "rotate-180 opacity-100" : "opacity-0"
                                        )}
                                    />
                                </button>
                            ) : (
                                <Link
                                    to={item.path!}
                                    className={cn(
                                        "flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-medium transition-colors hover:text-white py-2",
                                        location.pathname === item.path ? "text-white" : "text-white/50"
                                    )}
                                >
                                    {item.label}
                                </Link>
                            )}
                        </div>
                    ))}
                </div>

                {/* Right Area - Espacio vacío para balancear el logo o futuro CTA */}
                <div className="hidden md:flex items-center w-[120px] justify-end">
                    {/* Futuro botón de login o idioma */}
                </div>

                {/* Mobile Trigger */}
                <button
                    className="md:hidden text-white/50 hover:text-white hover:bg-white/10 p-2 rounded-full transition-all relative z-50"
                    onClick={() => setIsMobileOpen(!isMobileOpen)}
                >
                    {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* 
                MEGA MENU DESKTOP OVERLAY
            */}
            {navStructure.map((item) => (
                item.dropdown && (
                    <div
                        key={item.id}
                        className={cn(
                            "hidden md:block absolute top-full left-0 w-full bg-[#050505] border-b border-white/5 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] z-40 origin-top overflow-hidden",
                            activeMenu === item.id
                                ? "opacity-100 translate-y-0 visible max-h-[600px]"
                                : "opacity-0 -translate-y-4 invisible max-h-0"
                        )}
                    >
                        <div className="container mx-auto px-6 py-12">
                            <div className={cn("grid gap-12", item.gridCols)}>
                                {item.content}
                            </div>
                        </div>
                    </div>
                )
            ))}

            {/* 
                MOBILE MENU OVERLAY 
                Ocupa toda la pantalla, con fondo sólido
            */}
            <div className={cn(
                "fixed inset-0 z-40 bg-[#0a0a0a] pt-24 px-6 md:hidden overflow-y-auto transition-all duration-300 ease-in-out",
                isMobileOpen ? "opacity-100 visible translate-x-0" : "opacity-0 invisible translate-x-[100%]"
            )}>
                <div className="flex flex-col gap-8 pb-12">
                    {navStructure.map((item, i) => (
                        <div key={i} className="flex flex-col gap-4 border-b border-white/5 pb-6 last:border-0">
                            {item.dropdown ? (
                                <>
                                    <span className="text-white text-lg font-bold uppercase tracking-wider opacity-40">
                                        {item.label}
                                    </span>
                                    <div className="flex flex-col gap-4 pl-4 border-l border-white/10 ml-1">
                                        {item.mobileLinks?.map((link, k) => (
                                            <Link
                                                key={k}
                                                to={link.path}
                                                onClick={() => setIsMobileOpen(false)}
                                                className="text-white text-base py-1 hover:text-cielo-sec transition-colors"
                                            >
                                                {link.label}
                                            </Link>
                                        ))}
                                    </div>
                                </>
                            ) : (
                                <Link
                                    to={item.path!}
                                    onClick={() => setIsMobileOpen(false)}
                                    className="text-white text-lg font-bold uppercase tracking-wider"
                                >
                                    {item.label}
                                </Link>
                            )}
                        </div>
                    ))}

                    {/* Botón CTA extra para móvil */}
                    <Link
                        to="/contact"
                        onClick={() => setIsMobileOpen(false)}
                        className="mt-4 w-full bg-cielo-sec text-white text-center py-4 uppercase font-bold tracking-widest text-xs"
                    >
                        Contactar Ahora
                    </Link>
                </div>
            </div>
        </nav>
    );
}
