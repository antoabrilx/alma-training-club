    import { Activity, BarChart3, HeartHandshake, ShieldCheck } from "lucide-react";

    const reasons = [
    {
        icon: ShieldCheck,
        title: "Técnica antes que ego",
        text: "Entrenar fuerte no significa entrenar desordenado. En ALMA priorizamos ejecución, control y progresión.",
    },
    {
        icon: Activity,
        title: "Entrenamiento guiado",
        text: "No venís a improvisar. Cada clase tiene estructura, objetivo y acompañamiento para que sepas qué estás haciendo.",
    },
    {
        icon: HeartHandshake,
        title: "Comunidad real",
        text: "Un espacio donde entrenás acompañado, te sentís parte y encontrás energía para sostener el hábito.",
    },
    {
        icon: BarChart3,
        title: "Progreso medible",
        text: "Buscamos que mejores de verdad: más fuerza, mejor técnica, más resistencia y más confianza en tu cuerpo.",
    },
    ];

    function WhyAlma() {
    return (
        <section id="why-alma" className="border-t border-white/10 bg-black px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl">
            <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
            <div>
                <span className="text-sm font-bold uppercase tracking-[0.35em] text-yellow-400">
                Por qué ALMA
                </span>

                <h2 className="font-display mt-4 text-3xl font-black uppercase tracking-wide sm:text-4xl md:text-5xl lg:text-6xl">
                Entrená con intención, no por inercia
                </h2>
            </div>

            <p className="max-w-2xl text-base leading-relaxed text-white/65 sm:text-lg lg:justify-self-end">
                Más que acumular clases, buscamos construir un proceso. En ALMA el
                entrenamiento tiene dirección: moverte mejor, hacerte más fuerte y
                sostenerlo en el tiempo.
            </p>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            {reasons.map((reason) => {
                const Icon = reason.icon;

                return (
                <article
                    key={reason.title}
                    className="group rounded-lg border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-1 hover:border-yellow-400/50 hover:bg-white/[0.05]"
                >
                    <div className="flex h-12 w-12 items-center justify-center rounded bg-white/10 text-yellow-400 transition group-hover:bg-yellow-400 group-hover:text-black">
                    <Icon size={24} />
                    </div>

                    <h3 className="mt-6 font-bold uppercase tracking-wider">
                    {reason.title}
                    </h3>

                    <p className="mt-4 text-sm leading-relaxed text-white/60">
                    {reason.text}
                    </p>
                </article>
                );
            })}
            </div>

            <div className="mt-10 rounded-lg border border-yellow-400/25 bg-yellow-400/10 p-5 sm:p-7">
            <p className="font-display text-xl font-black uppercase tracking-wide sm:text-2xl md:text-3xl">
                La diferencia no está solo en entrenar más. Está en entrenar mejor,
                con gente que te acompaña y un lugar que te empuja a volver.
            </p>
            </div>
        </div>
        </section>
    );
    }

    export default WhyAlma;
