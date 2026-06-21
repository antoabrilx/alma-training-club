    import { MapPin, Menu, MessageCircle, X } from "lucide-react";
    import { useState } from "react";
    import { Link } from "react-router-dom";
    import { FaInstagram } from "react-icons/fa";
    import logoAlma from "../assets/images/box/ALMA_blanco_transparente.png";

const links = [
    ["Programas", "/#programas"],
    ["Packs", "/#packs"],
    ["Horarios", "/horarios"],
    ["Staff", "/#staff"],
    ["Comunidad", "/#comunidad"],
    ["TEAM", "/#team"],
    ["Contacto", "/#contacto"],
];

function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <nav className="fixed top-0 z-50 w-full border-b border-white/5 bg-black/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:py-4">
            <Link to="/" className="block" onClick={() => setOpen(false)} aria-label="ALMA">
            <img src={logoAlma} alt="ALMA" className="h-6 w-auto md:h-7" />
            </Link>

            <div className="hidden items-center gap-4 text-xs font-medium uppercase tracking-wider lg:flex xl:gap-6 xl:text-sm">
            {links.map(([label, href]) => (
                <Link key={href} to={href} className="transition hover:text-yellow-400">
                    {label}
                </Link>
                ))}
            </div>

            <div className="flex items-center gap-4">
            <a
                href="https://www.instagram.com/alma_trainingclub/?hl=es"
                target="_blank"
                rel="noreferrer"
                className="hover:text-yellow-400"
                aria-label="Instagram"
                >
                <FaInstagram size={20} />
                </a>

            <a href="https://wa.me/542996214932" target="_blank" rel="noreferrer" className="hover:text-green-400">
                <MessageCircle size={20} />
            </a>

            <a 
                href="https://maps.app.goo.gl/LVvC1Dd7pM8RhyKs9" 
                target="_blank" 
                rel="noreferrer" 
                className="hover:text-red-400"
            >
                <MapPin size={20} />
            </a>

            <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Abrir menu">
                {open ? <X size={24} /> : <Menu size={24} />}
            </button>
            </div>
        </div>

        {open && (
            <div className="absolute left-4 right-4 top-full space-y-5 rounded-b-lg border border-t-0 border-white/10 bg-black/95 p-6 text-right text-sm uppercase tracking-wider shadow-2xl backdrop-blur-md sm:left-auto sm:w-72 lg:hidden">
            {links.map(([label, href]) => (
                <Link
                    key={href}
                    to={href}
                    onClick={() => setOpen(false)}
                    className="block transition hover:text-yellow-400"
                >
                    {label}
                </Link>
            ))}
            </div>
        )}
        </nav>
    );
    }

    export default Navbar;
