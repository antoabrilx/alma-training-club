    import { Dumbbell, Medal, MoveUpRight } from "lucide-react";
    import coachOneImg from "../assets/images/coaches/ALMA-13.jpg";
    import coachTwoImg from "../assets/images/coaches/ALMA-17.jpg";
    import coachThreeImg from "../assets/images/coaches/ALMA-30.jpg";

    const staff = [
    {
        name: "Gabi",
        role: "Head Coach",
        specialty: "CrossFit, fuerza y técnica",
        description:
        "Acompaña cada clase con foco en ejecución, progresión y rendimiento real.",
        image: coachOneImg,
    },
    {
        name: "Cristian",
        role: "Coach",
        specialty: "Funcional, movilidad y acondicionamiento",
        description:
        "Entrenamientos dinámicos para mejorar movimiento, resistencia y confianza.",
        image: coachTwoImg,
    },
    {
        name: "Pochi",
        role: "Coach",
        specialty: "Hyrox, endurance y preparación física",
        description:
        "Trabajo orientado a capacidad aeróbica, fuerza aplicada y objetivos concretos.",
        image: coachThreeImg,
    },
    ];

    function Staff() {
    return (
        <section id="staff" className="border-t border-white/10 bg-black px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl">
            <div className="grid gap-8 md:grid-cols-[0.85fr_1.15fr] md:items-end">
            <div>
                <span className="text-sm font-bold uppercase tracking-[0.35em] text-yellow-400">
                Staff
                </span>

                <h2 className="font-display mt-4 text-3xl font-black uppercase tracking-wide sm:text-4xl md:text-5xl lg:text-6xl">
                Coaches que te guían de verdad
                </h2>
            </div>

            <p className="max-w-2xl text-base leading-relaxed text-white/65 md:justify-self-end">
                En ALMA no se trata solo de entrenar fuerte. Se trata de entrenar con criterio,
                técnica y seguimiento para que puedas progresar sin perder de vista tu cuerpo.
            </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-7">
            {staff.map((member) => (
                <article
                key={member.name}
                className="group overflow-hidden rounded-lg border border-white/10 bg-white/[0.03] transition duration-300 hover:-translate-y-1 hover:border-yellow-400/50 hover:bg-white/[0.05]"
                >
                <div className="relative h-80 overflow-hidden sm:h-96 lg:h-[420px]">
                    <img
                    src={member.image}
                    alt={member.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />

                    <div className="absolute left-5 top-5 rounded bg-yellow-400 px-3 py-1 text-xs font-black uppercase tracking-widest text-black">
                    {member.role}
                    </div>

                    <div className="absolute bottom-5 left-5 right-5">
                    <h3 className="font-display text-3xl font-black uppercase tracking-wide">
                        {member.name}
                    </h3>

                    <p className="mt-2 text-sm font-bold uppercase tracking-wider text-yellow-400">
                        {member.specialty}
                    </p>
                    </div>
                </div>

                <div className="space-y-5 p-6">
                    <p className="text-sm leading-relaxed text-white/70">
                    {member.description}
                    </p>

                    <div className="flex items-center justify-between border-t border-white/10 pt-5">
                    <div className="flex items-center gap-3 text-white/60">
                        <Dumbbell size={18} />
                        <Medal size={18} />
                    </div>

                    <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/45 transition group-hover:text-yellow-400">
                        ALMA Coach
                        <MoveUpRight size={16} />
                    </span>
                    </div>
                </div>
                </article>
            ))}
            </div>
        </div>
        </section>
    );
    }

    export default Staff;
