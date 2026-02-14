import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-[#050505] border-t border-white/5 pt-20 pb-12 text-sm">
            <div className="container mx-auto px-6 max-w-7xl">

                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">

                    {/* ── Brand ── */}
                    <div className="space-y-6">
                        <Link to="/" className="block">
                            <span className="text-2xl font-black uppercase tracking-tighter text-white">Vectra</span>
                        </Link>
                        <p className="text-cielo-muted font-light leading-relaxed text-xs max-w-xs">
                            Expertos en el acabado final. Especialistas en sistemas constructivos ligeros, PVC y Drywall en Santa Cruz, Bolivia.
                        </p>
                        <div className="flex gap-4">
                            {/* Social Placeholders */}
                            <a href="#" className="text-white/40 hover:text-white transition-colors bg-white/5 p-2 rounded-full"><Facebook size={16} /></a>
                            <a href="#" className="text-white/40 hover:text-white transition-colors bg-white/5 p-2 rounded-full"><Instagram size={16} /></a>
                            <a href="#" className="text-white/40 hover:text-white transition-colors bg-white/5 p-2 rounded-full"><Linkedin size={16} /></a>
                        </div>
                    </div>

                    {/* ── Col 1: Empresa ── */}
                    <div>
                        <h4 className="font-bold text-white uppercase tracking-widest text-xs mb-6">Empresa</h4>
                        <ul className="space-y-3 font-light text-cielo-muted">
                            <li><Link to="/about" className="hover:text-cielo-sec transition-colors">Quiénes Somos</Link></li>
                            <li><Link to="/history" className="hover:text-cielo-sec transition-colors">Nuestra Historia</Link></li>
                            <li><Link to="/suppliers" className="hover:text-cielo-sec transition-colors">Proveedores & Marcas</Link></li>
                            <li><Link to="/warranty" className="hover:text-cielo-sec transition-colors">Garantía y Calidad</Link></li>
                            <li><Link to="/contact" className="hover:text-cielo-sec transition-colors">Sucursales</Link></li>
                        </ul>
                    </div>

                    {/* ── Col 2: Soluciones ── */}
                    <div>
                        <h4 className="font-bold text-white uppercase tracking-widest text-xs mb-6">Catálogo</h4>
                        <ul className="space-y-3 font-light text-cielo-muted">
                            <li><Link to="/catalog" className="hover:text-cielo-sec transition-colors">Ver Todo el Catálogo</Link></li>
                            <li><Link to="/systems" className="hover:text-cielo-sec transition-colors">Sistemas Constructivos</Link></li>
                            <li><Link to="/resources" className="hover:text-cielo-sec transition-colors">Centro de Descargas</Link></li>

                        </ul>
                    </div>

                    {/* ── Col 3: Contacto Rápido ── */}
                    <div>
                        <h4 className="font-bold text-white uppercase tracking-widest text-xs mb-6">Contacto</h4>
                        <ul className="space-y-4 font-light text-cielo-muted">
                            <li className="flex gap-3 items-start">
                                <MapPin size={16} className="text-cielo-sec mt-0.5 shrink-0" />
                                <span>Av. Cristo Redentor, 4to Anillo<br />Santa Cruz, Bolivia</span>
                            </li>
                            <li className="flex gap-3 items-center">
                                <Phone size={16} className="text-cielo-sec shrink-0" />
                                <a href="tel:+59177300000" className="hover:text-white transition-colors">+591 773-00000</a>
                            </li>
                            <li className="flex gap-3 items-center">
                                <Mail size={16} className="text-cielo-sec shrink-0" />
                                <a href="mailto:info@vectra.bo" className="hover:text-white transition-colors">info@vectra.bo</a>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* ── Bottom Bar ── */}
                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-light text-white/30">
                    <p>© {new Date().getFullYear()} VECTRA. Todos los derechos reservados.</p>
                    <div className="flex gap-6">
                        <Link to="/privacy" className="hover:text-white transition-colors">Privacidad</Link>
                        <Link to="/terms" className="hover:text-white transition-colors">Términos</Link>
                    </div>
                </div>

            </div>
        </footer>
    );
}
