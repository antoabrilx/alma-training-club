    import { Link } from "react-router-dom";
    import { ArrowRight, HeartHandshake, Users, Zap } from "lucide-react";
    import communityMainImg from "../assets/images/people/ALMA - DM MEDIA-43.jpg";

    const highlights = [
    {
        icon: Users,
        title: "Grupo",
        text: "Entrenás acompañado, con energía y seguimiento.",
    },
    {
        icon: Zap,
        title: "Progreso",
        text: "Cada clase tiene intención, técnica y constancia.",
    },
    {
        icon: HeartHandshake,
        title: "Pertenencia",
        text: "Un lugar para exigirte y sentirte parte.",
    },
    ];

    function Community() {
    return (
        <section
        id="comunidad"
        className="overflow-hidden border-t border-white/10 bg-zinc-950 px-4 py-16 sm:px-6 sm:py-20 lg:py-24"
        >
        <div className="mx-auto max-w-7xl">
            <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
                <span className="text-sm font-bold uppercase tracking-[0.35em] text-yellow-400">
                Comunidad
                </span>

                <h2 className="font-display mt-4 text-3xl font-black uppercase tracking-wide sm:text-4xl md:text-5xl lg:text-6xl">
                Entrenar se vuelve más fácil cuando no lo hacés solo
                </h2>

                <p className="mt-6 text-lg leading-relaxed text-white/70">
                En ALMA cada clase está pensada para que te sientas acompañado,
                exigido y motivado, sin importar tu nivel inicial. Acá el progreso
                se construye con técnica, constancia y grupo.
                </p>

                <Link
                to="/#contacto"
                className="mt-9 inline-flex items-center gap-3 rounded bg-yellow-400 px-7 py-4 text-sm font-black uppercase tracking-widest text-black transition hover:bg-yellow-300"
                >
                Sumate a ALMA
                <ArrowRight size={18} />
                </Link>
            </div>

            <div className="relative overflow-hidden rounded-lg border border-white/10">
                <img
                src={communityMainImg}
                alt="Comunidad ALMA entrenando"
                className="h-80 w-full object-cover sm:h-[420px] lg:h-[520px]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />

                <div className="absolute bottom-6 left-6 right-6">
                <span className="rounded bg-yellow-400 px-4 py-2 text-xs font-black uppercase tracking-widest text-black">
                    ALMA Community
                </span>

                <p className="mt-4 max-w-xl text-lg font-semibold leading-relaxed text-white">
                    Más que una clase: un espacio donde entrenar fuerte, aprender y volver con ganas.
                </p>
                </div>
            </div>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
            {highlights.map((item) => {
                const Icon = item.icon;

                return (
                <div
                    key={item.title}
                    className="rounded-lg border border-white/10 bg-white/[0.03] p-6"
                >
                    <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded bg-white/10 text-yellow-400">
                        <Icon size={22} />
                    </div>

                    <div>
                        <h3 className="font-bold uppercase tracking-wider">
                        {item.title}
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-white/60">
                        {item.text}
                        </p>
                    </div>
                    </div>
                </div>
                );
            })}
            </div>
        </div>
        </section>
    );
    }

    export default Community;
