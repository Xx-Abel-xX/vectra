import { PageHero } from "../components/ui/PageHero";
import { MapPin, Phone, Clock, Send } from "lucide-react";
import { useState } from "react";

export function Contact() {
    const [formState, setFormState] = useState({ name: "", email: "", message: "" });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert("Mensaje enviado (Simulación). Nos pondremos en contacto pronto.");
        setFormState({ name: "", email: "", message: "" });
    };

    return (
        <div className="bg-cielo-main min-h-screen text-white">
            <PageHero variant="blueprint" label="LOC — Red Comercial">
                <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-[0.9] mb-6">
                    Nuestras<br />
                    <span className="text-white">Ubicaciones</span>
                </h1>
                <p className="text-cielo-muted font-light max-w-xl text-lg leading-relaxed mix-blend-plus-lighter opacity-90">
                    Visita nuestros showrooms y centros de distribución. Atención personalizada por ingenieros especialistas.
                </p>
            </PageHero>

            {/* ── Sucursales Grid ── */}
            <section className="py-24 border-b border-white/5">
                <div className="container mx-auto px-6 max-w-6xl">
                    <div className="grid md:grid-cols-2 gap-12">

                        {/* SUCURSAL 1: MATRIZ */}
                        <div className="bg-[#0a0a0a] border border-white/5 p-8 group hover:border-cielo-sec/50 transition-colors relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <span className="text-6xl font-black text-white">01</span>
                            </div>

                            <h2 className="text-2xl font-black uppercase tracking-tight text-white mb-2">Casa Matriz</h2>
                            <p className="text-cielo-sec text-xs font-bold uppercase tracking-widest mb-8">Showroom & Ventas</p>

                            <ul className="space-y-6">
                                <li className="flex gap-4">
                                    <div className="bg-white/5 p-2 rounded-full h-fit"><MapPin className="w-5 h-5 text-white" /></div>
                                    <div>
                                        <strong className="block text-white text-sm uppercase mb-1">Dirección</strong>
                                        <span className="text-cielo-muted text-sm font-light">Av. Cristo Redentor, 4to Anillo<br />Santa Cruz de la Sierra, Bolivia</span>
                                    </div>
                                </li>
                                <li className="flex gap-4">
                                    <div className="bg-white/5 p-2 rounded-full h-fit"><Clock className="w-5 h-5 text-white" /></div>
                                    <div>
                                        <strong className="block text-white text-sm uppercase mb-1">Horario Atención</strong>
                                        <span className="text-cielo-muted text-sm font-light">Lun - Vie: 08:00 - 18:00<br />Sáb: 08:30 - 12:30</span>
                                    </div>
                                </li>
                                <li className="flex gap-4">
                                    <div className="bg-white/5 p-2 rounded-full h-fit"><Phone className="w-5 h-5 text-white" /></div>
                                    <div>
                                        <strong className="block text-white text-sm uppercase mb-1">Contacto Directo</strong>
                                        <span className="text-cielo-muted text-sm font-light text-cielo-sec hover:underline cursor-pointer">+591 773-00000</span>
                                    </div>
                                </li>
                            </ul>
                        </div>

                        {/* SUCURSAL 2: ALMACÉN */}
                        <div className="bg-[#0a0a0a] border border-white/5 p-8 group hover:border-cielo-sec/50 transition-colors relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <span className="text-6xl font-black text-white">02</span>
                            </div>

                            <h2 className="text-2xl font-black uppercase tracking-tight text-white mb-2">Centro Logístico</h2>
                            <p className="text-cielo-sec text-xs font-bold uppercase tracking-widest mb-8">Retiro de Material & Mayoreo</p>

                            <ul className="space-y-6">
                                <li className="flex gap-4">
                                    <div className="bg-white/5 p-2 rounded-full h-fit"><MapPin className="w-5 h-5 text-white" /></div>
                                    <div>
                                        <strong className="block text-white text-sm uppercase mb-1">Dirección</strong>
                                        <span className="text-cielo-muted text-sm font-light">Parque Industrial, Manzano 15<br />Galpón VECTRA</span>
                                    </div>
                                </li>
                                <li className="flex gap-4">
                                    <div className="bg-white/5 p-2 rounded-full h-fit"><Clock className="w-5 h-5 text-white" /></div>
                                    <div>
                                        <strong className="block text-white text-sm uppercase mb-1">Horario de Carga</strong>
                                        <span className="text-cielo-muted text-sm font-light">Lun - Vie: 07:30 - 16:30<br />(Horario Continuo)</span>
                                    </div>
                                </li>
                            </ul>
                        </div>

                    </div>
                </div>
            </section>

            {/* ── Mapa & Formulario ── */}
            <section className="bg-[#080808]">
                <div className="grid md:grid-cols-2 min-h-[600px]">

                    {/* Mapa (Iframe Google Maps Simulado) */}
                    <div className="relative bg-[#1a1a1a] min-h-[400px] md:min-h-full grayscale hover:grayscale-0 transition-all duration-700">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3799.559902648784!2d-63.18117768568864!3d-17.78036578784409!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x93f1e81b67d30831%3A0x6a2182270921580!2sSanta%20Cruz%20de%20la%20Sierra!5e0!3m2!1ses-419!2sbo!4v1645000000000!5m2!1ses-419!2sbo"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            title="Mapa Ubicación"
                            className="absolute inset-0"
                        />
                    </div>

                    {/* Formulario */}
                    <div className="p-12 md:p-24 flex flex-col justify-center">
                        <div className="mb-12">
                            <span className="text-cielo-sec text-xs font-bold uppercase tracking-widest mb-2 block">¿Dudas Técnicas?</span>
                            <h2 className="text-3xl font-black uppercase tracking-tight text-white">Escríbenos</h2>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-white/60 uppercase tracking-widest">Nombre Completo</label>
                                <input
                                    type="text"
                                    value={formState.name}
                                    onChange={e => setFormState({ ...formState, name: e.target.value })}
                                    className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:border-cielo-sec focus:outline-none transition-colors"
                                    placeholder="Juan Pérez"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-white/60 uppercase tracking-widest">Correo Electrónico</label>
                                <input
                                    type="email"
                                    value={formState.email}
                                    onChange={e => setFormState({ ...formState, email: e.target.value })}
                                    className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:border-cielo-sec focus:outline-none transition-colors"
                                    placeholder="juan@empresa.com"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-white/60 uppercase tracking-widest">Consulta</label>
                                <textarea
                                    rows={4}
                                    value={formState.message}
                                    onChange={e => setFormState({ ...formState, message: e.target.value })}
                                    className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:border-cielo-sec focus:outline-none transition-colors resize-none"
                                    placeholder="Estoy interesado en..."
                                />
                            </div>

                            <button
                                type="submit"
                                className="mt-8 bg-white text-black hover:bg-cielo-sec hover:text-white px-8 py-4 text-xs font-black uppercase tracking-[0.2em] transition-all flex items-center gap-4 w-full md:w-auto justify-center"
                            >
                                Enviar Mensaje <Send className="w-4 h-4" />
                            </button>
                        </form>
                    </div>

                </div>
            </section>
        </div>
    );
}
