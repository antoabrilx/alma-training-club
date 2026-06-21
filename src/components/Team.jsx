    import { Link } from "react-router-dom";
    import { ArrowRight, CheckCircle2, Flame, Gauge, Medal, Trophy } from "lucide-react";
    import teamImg from "../assets/images/people/ALMAFEBRERO_DMMEDIA-75.jpg";

    const requirements = [
    "Entrenar con constancia",
    "Buscar rendimiento real",
    "Aceptar correcciones técnicas",
    "Comprometerse con el proceso",
    ];

    const focusAreas = [
    "Fuerza",
    "Endurance",
    "Estrategia",
    "Competencia",
    ];

    function Team() {
    return (
        <section id="team" className="border-t border-white/10 bg-black px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl">
            <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-stretch xl:gap-10">
            <div className="flex flex-col justify-between rounded-lg border border-white/10 bg-zinc-950 p-5 sm:p-7 md:p-10">
                <div>
                <span className="inline-flex items-center gap-2 rounded bg-yellow-400 px-4 py-2 text-xs font-black uppercase tracking-widest text-black">
                    <Trophy size={16} />
                    ALMA Team
                </span>

                <h2 className="font-display mt-6 text-3xl font-black uppercase leading-tight tracking-wide sm:text-4xl md:text-5xl lg:text-6xl">
                    Competir también se entrena
                </h2>

                <p className="mt-6 text-lg leading-relaxed text-white/70">
                    ALMA Team es el espacio para atletas que quieren preparar competencias,
                    mejorar su rendimiento y representar al club con compromiso.
                </p>

                <p className="mt-5 text-base leading-relaxed text-white/55">
                    No es una clase más. Es un proceso con intención: entrenamientos más
                    específicos, foco en estrategia, correcciones constantes y una mentalidad
                    orientada a superarse.
                </p>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-10">
                <div className="rounded border border-white/10 bg-black p-5">
                    <p className="font-display text-4xl font-black text-yellow-400">
                    RX
                    </p>
                    <p className="mt-2 text-xs font-bold uppercase tracking-widest text-white/50">
                    Mentalidad competitiva
                    </p>
                </div>

                <div className="rounded border border-white/10 bg-black p-5">
                    <p className="font-display text-4xl font-black text-yellow-400">
                    100%
                    </p>
                    <p className="mt-2 text-xs font-bold uppercase tracking-widest text-white/50">
                    Compromiso
                    </p>
                </div>
                </div>
            </div>

            <div className="relative min-h-[460px] overflow-hidden rounded-lg border border-white/10 sm:min-h-[560px]">
                <img
                src={teamImg}
                alt="ALMA Team"
                className="absolute inset-0 h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />

                <div className="absolute left-4 right-4 top-4 flex flex-wrap gap-2 sm:left-6 sm:right-6 sm:top-6 sm:gap-3">
                {focusAreas.map((area) => (
                    <span
                    key={area}
                    className="rounded border border-white/15 bg-black/45 px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur-sm sm:text-xs"
                    >
                    {area}
                    </span>
                ))}
                </div>

                <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6">
                <div className="max-w-xl rounded-lg border border-white/10 bg-black/70 p-5 backdrop-blur-sm sm:p-6">
                    <div className="flex items-center gap-3 text-yellow-400">
                    <Flame size={22} />
                    <p className="text-sm font-black uppercase tracking-widest">
                        Alto rendimiento
                    </p>
                    </div>

                    <p className="mt-4 text-base font-semibold leading-relaxed text-white sm:text-lg">
                    Para quienes quieren dejar de entrenar “cuando pueden” y empezar
                    a prepararse como atletas.
                    </p>
                </div>
                </div>
            </div>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1fr_1fr]">
            <div className="rounded-lg border border-white/10 bg-white/[0.03] p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded bg-white/10 text-yellow-400">
                <Gauge size={24} />
                </div>

                <h3 className="mt-5 font-bold uppercase tracking-wider">
                Preparación física
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-white/60">
                Trabajo específico de fuerza, resistencia, pacing y recuperación para
                sostener intensidad en competencia.
                </p>
            </div>

            <div className="rounded-lg border border-white/10 bg-white/[0.03] p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded bg-white/10 text-yellow-400">
                <Medal size={24} />
                </div>

                <h3 className="mt-5 font-bold uppercase tracking-wider">
                Mentalidad de equipo
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-white/60">
                Entrenás con atletas que empujan el estándar, comparten objetivos y
                entienden que el proceso es colectivo.
                </p>
            </div>

            <div className="rounded-lg border border-yellow-400/30 bg-yellow-400/10 p-6">
                <h3 className="font-bold uppercase tracking-wider text-yellow-400">
                Para sumarte necesitás
                </h3>

                <div className="mt-5 space-y-3">
                {requirements.map((item) => (
                    <div key={item} className="flex items-center gap-3 text-sm text-white/75">
                    <CheckCircle2 size={18} className="shrink-0 text-yellow-400" />
                    <span>{item}</span>
                    </div>
                ))}
                </div>
            </div>
            </div>

            <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-lg border border-white/10 bg-zinc-950 p-5 sm:p-7 md:flex-row md:items-center">
            <div>
                <p className="text-sm font-bold uppercase tracking-[0.3em] text-yellow-400">
                Próximo paso
                </p>

                <h3 className="font-display mt-3 text-2xl font-black uppercase tracking-wide sm:text-3xl">
                Si querés competir, empezá por prepararte bien.
                </h3>
            </div>

            <Link
                to="/#contacto"
                className="inline-flex shrink-0 items-center gap-3 rounded bg-yellow-400 px-7 py-4 text-sm font-black uppercase tracking-widest text-black transition hover:bg-yellow-300"
            >
                Quiero sumarme
                <ArrowRight size={18} />
            </Link>
            </div>
        </div>
        </section>
    );
    }

    export default Team;
