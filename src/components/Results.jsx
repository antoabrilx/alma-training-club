    function Team() {
    return (
        <section id="team" className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2">
        <img
            src="https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1200&q=80"
            alt="Atletas ALMA Team compitiendo"
            className="h-96 w-full rounded-lg object-cover"
        />

        <div>
            <h2 className="font-display text-4xl font-bold uppercase tracking-wide md:text-5xl">
            ALMA Team
            </h2>
            <p className="mt-6 leading-relaxed opacity-80">
            Nuestro equipo de competición. Atletas comprometidos que buscan la excelencia, el compromiso total y representar a ALMA en los eventos más exigentes. Si tu objetivo es llevar tu rendimiento al siguiente nivel y competir, este es tu lugar.
            </p>
        </div>
        </section>
    );
    }

    export default Team;