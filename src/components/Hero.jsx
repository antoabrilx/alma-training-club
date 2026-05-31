    function Hero() {
    return (
        <header className="min-h-screen bg-black text-white flex items-center justify-center px-6 pt-20">
        <div className="max-w-5xl text-center">
            <p className="text-red-500 uppercase tracking-[0.4em] font-bold mb-4">
            Alma Training Club
            </p>

            <h1 className="text-5xl md:text-7xl font-black uppercase leading-tight">
            Entrená con propósito.
            <br />
            Superá tus límites.
            </h1>

            <p className="mt-6 text-lg md:text-2xl text-white/75 max-w-2xl mx-auto">
            CrossFit, fuerza y comunidad en un espacio pensado para transformar tu cuerpo y tu mentalidad.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a
                href="#contacto"
                className="bg-yellow-400 text-black px-8 py-4 rounded font-bold uppercase tracking-wide hover:bg-yellow-300 transition"
            >
                Clase de prueba
            </a>

            <a
                href="#servicios"
                className="border border-white/30 px-8 py-4 rounded font-bold uppercase tracking-wide hover:bg-white hover:text-black transition"
            >
                Ver clases
            </a>
            </div>
        </div>
        </header>
    );
    }

    export default Hero;