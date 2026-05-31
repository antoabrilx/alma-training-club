    // src/components/Navbar.jsx

    import { MessageCircle, MapPin, Menu, Dumbbell } from "lucide-react";
    function Navbar() {
    return (
        <nav className="fixed top-0 w-full z-50 bg-black/90 backdrop-blur-sm border-b border-white/10 text-white">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <span className="font-black text-2xl tracking-wider">
            ALMA
            </span>

            <div className="hidden md:flex items-center gap-6 text-sm uppercase tracking-wider font-medium">
            <a href="#servicios" className="hover:text-yellow-400">Servicios</a>
            <a href="#horarios" className="hover:text-yellow-400">Horarios</a>
            <a href="#coaches" className="hover:text-yellow-400">Coaches</a>
            <a href="#planes" className="hover:text-yellow-400">Planes</a>
            <a href="#contacto" className="hover:text-yellow-400">Contacto</a>
            </div>

            <div className="flex items-center gap-4">
            <Dumbbell size={20} />
            <MessageCircle size={20} />
            <MapPin size={20} />
            <Menu className="md:hidden" size={24} />
            </div>
        </div>
        </nav>
    );
    }

    export default Navbar;