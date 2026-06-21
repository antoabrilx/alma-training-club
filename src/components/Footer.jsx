    import { MapPin, MessageCircle } from "lucide-react";
    import { FaInstagram } from "react-icons/fa";

    function Footer() {
    return (
        <footer id="ubicacion" className="border-t border-white/10 py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:px-6 md:flex-row md:text-left">
            <div className="flex flex-wrap items-center justify-center gap-5 md:justify-start">
            <a
                href="https://www.instagram.com/alma_trainingclub/?hl=es"
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-yellow-400"
                aria-label="Instagram"
                >
                <FaInstagram size={22} />
                </a>

            <a href="https://wa.me/542996214932" target="_blank" rel="noreferrer" className="transition hover:text-green-400">
                <MessageCircle size={22} />
            </a>

            <a 
                href="https://maps.app.goo.gl/LVvC1Dd7pM8RhyKs9" 
                target="_blank" 
                rel="noreferrer" 
                className="flex items-center gap-2 text-sm opacity-60 transition hover:opacity-100 hover:text-red-400"
            >
                <MapPin size={16} />
                Neuquén, Argentina
            </a>
            </div>

            <p className="text-sm opacity-50">
            © 2026 ALMA Training Club. Todos los derechos reservados.
            </p>
        </div>
        </footer>
    );
    }

    export default Footer;
