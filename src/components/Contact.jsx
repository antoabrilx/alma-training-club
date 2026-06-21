    import { useState } from "react";
    import { Link } from "react-router-dom";
    import { Clock, MapPin, MessageCircle, Send } from "lucide-react";
    import { FaInstagram } from "react-icons/fa";

    const whatsappNumber = "542996214932";
    const mapsUrl = "https://maps.app.goo.gl/LVvC1Dd7pM8RhyKs9";

    function Contact() {
    const [status, setStatus] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        const form = e.target;
        const name = form.name.value.trim();
        const email = form.email.value.trim();
        const message = form.message.value.trim();

        const whatsappMessage = `Hola ALMA, quiero hacer una consulta.

    Nombre: ${name}
    Email: ${email}

    Mensaje:
    ${message}`;

        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        whatsappMessage
        )}`;

        window.open(whatsappUrl, "_blank", "noopener,noreferrer");

        setStatus("SUCCESS");
        form.reset();
    };

    return (
        <section id="contacto" className="border-t border-white/10 bg-zinc-950 px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
            <span className="text-sm font-bold uppercase tracking-[0.35em] text-yellow-400">
                Contacto
            </span>

            <h2 className="font-display mt-4 text-3xl font-black uppercase tracking-wide sm:text-4xl md:text-5xl lg:text-6xl">
                Empezá a entrenar en ALMA
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
                Contanos qué estás buscando y te ayudamos a encontrar el mejor horario, plan o disciplina para empezar.
            </p>
            </div>

            <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-[0.9fr_1.1fr]">
            <aside className="space-y-5">
                <div className="rounded-lg border border-white/10 bg-white/[0.03] p-5 sm:p-6">
                <div className="flex items-start gap-4">
                    <div className="rounded bg-yellow-400 p-3 text-black">
                    <MessageCircle size={22} />
                    </div>

                    <div>
                    <h3 className="font-bold uppercase tracking-wider">
                        WhatsApp
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-white/65">
                        Escribinos directo para consultar cupos, horarios o planes disponibles.
                    </p>

                    <a
                        href={`https://wa.me/${whatsappNumber}`}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-4 inline-block text-sm font-bold uppercase tracking-wider text-yellow-400 hover:text-yellow-300"
                    >
                        Abrir WhatsApp
                    </a>
                    </div>
                </div>
                </div>

                <a
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="block rounded-lg border border-white/10 bg-white/[0.03] p-5 transition hover:border-red-400/60 hover:bg-white/[0.06] sm:p-6"
                >
                <div className="flex items-start gap-4">
                    <div className="rounded bg-white/10 p-3 text-yellow-400">
                    <MapPin size={22} />
                    </div>

                    <div>
                    <h3 className="font-bold uppercase tracking-wider">
                        Ubicación
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-white/65">
                        Abrir ubicación en Google Maps.
                    </p>
                    </div>
                </div>
                </a>

                <Link
                to="/horarios"
                className="block rounded-lg border border-white/10 bg-white/[0.03] p-5 transition hover:border-yellow-400/60 hover:bg-white/[0.06] sm:p-6"
                >
                <div className="flex items-start gap-4">
                    <div className="rounded bg-white/10 p-3 text-yellow-400">
                    <Clock size={22} />
                    </div>

                    <div>
                    <h3 className="font-bold uppercase tracking-wider">
                        Horarios
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-white/65">
                        Ver clases y horarios disponibles.
                    </p>
                    </div>
                </div>
                </Link>

                <div className="flex gap-3">
                <a
                    href="https://www.instagram.com/alma_trainingclub/?hl=es"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="flex h-11 w-11 items-center justify-center rounded border border-white/10 bg-white/[0.03] text-white transition hover:border-yellow-400 hover:text-yellow-400"
                >
                    <FaInstagram size={20} />
                </a>

                <a
                    href={`https://wa.me/${whatsappNumber}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="WhatsApp"
                    className="flex h-11 w-11 items-center justify-center rounded border border-white/10 bg-white/[0.03] text-white transition hover:border-green-400 hover:text-green-400"
                >
                    <MessageCircle size={20} />
                </a>
                </div>
            </aside>

            <div className="rounded-lg border border-white/10 bg-white/[0.04] p-5 shadow-2xl shadow-black/30 sm:p-6 md:p-8">
                {status === "SUCCESS" ? (
                <div className="flex min-h-[320px] flex-col items-center justify-center text-center sm:min-h-[420px]">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-yellow-400 text-black">
                    <MessageCircle size={30} />
                    </div>

                    <h3 className="mt-6 text-2xl font-bold uppercase tracking-widest text-yellow-400">
                    Mensaje listo
                    </h3>

                    <p className="mt-4 max-w-md text-white/70">
                    Se abrió WhatsApp con tu consulta preparada. Solo tenés que enviarla.
                    </p>

                    <button
                    onClick={() => setStatus("")}
                    className="mt-8 rounded border border-white/15 px-5 py-3 text-xs font-bold uppercase tracking-widest text-white/70 transition hover:border-yellow-400 hover:text-yellow-400"
                    >
                    Enviar otro mensaje
                    </button>
                </div>
                ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid gap-5 md:grid-cols-2">
                    <div>
                        <label htmlFor="name" className="mb-2 block text-xs font-bold uppercase tracking-widest text-white/60">
                        Nombre
                        </label>

                        <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        placeholder="Tu nombre"
                        className="w-full rounded border border-white/10 bg-black/30 px-4 py-4 text-white placeholder:text-white/25 transition focus:border-yellow-400 focus:outline-none"
                        />
                    </div>

                    <div>
                        <label htmlFor="email" className="mb-2 block text-xs font-bold uppercase tracking-widest text-white/60">
                        Email
                        </label>

                        <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        placeholder="tu@email.com"
                        className="w-full rounded border border-white/10 bg-black/30 px-4 py-4 text-white placeholder:text-white/25 transition focus:border-yellow-400 focus:outline-none"
                        />
                    </div>
                    </div>

                    <div>
                    <label htmlFor="message" className="mb-2 block text-xs font-bold uppercase tracking-widest text-white/60">
                        Mensaje
                    </label>

                    <textarea
                        id="message"
                        name="message"
                        rows="6"
                        required
                        placeholder="Contanos qué disciplina te interesa o qué querés consultar..."
                        className="w-full resize-none rounded border border-white/10 bg-black/30 px-4 py-4 text-white placeholder:text-white/25 transition focus:border-yellow-400 focus:outline-none"
                    />
                    </div>

                    <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-3 rounded bg-yellow-400 py-4 font-bold uppercase tracking-widest text-black transition hover:bg-yellow-300"
                    >
                    Enviar por WhatsApp
                    <Send size={18} />
                    </button>

                    <p className="text-center text-xs leading-relaxed text-white/40">
                    Al enviar, se abrirá WhatsApp con tu consulta lista para mandar.
                    </p>
                </form>
                )}
            </div>
            </div>
        </div>
        </section>
    );
    }

    export default Contact;
