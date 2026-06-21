    import { Link, useParams } from "react-router-dom";
    import { services } from "../data/services";

    function ServiceDetail() {
    const { slug } = useParams();

    const service = services.find((item) => item.slug === slug);

    if (!service) {
        return (
        <section className="min-h-screen px-4 py-28 text-center sm:px-6 sm:py-32">
            <h1 className="font-display text-3xl font-bold uppercase sm:text-4xl">
            Programa no encontrado
            </h1>

            <Link
            to="/#programas"
            className="mt-8 inline-block rounded bg-yellow-400 px-6 py-3 font-bold uppercase text-black"
            >
            Volver a programas
            </Link>
        </section>
        );
    }

    return (
        <section className="min-h-screen px-4 py-28 sm:px-6 sm:py-32">
        <div className="mx-auto max-w-6xl">
            <Link
            to="/#programas"
            className="text-sm font-bold uppercase tracking-wider text-yellow-400 hover:text-yellow-300"
            >
            Volver a programas
            </Link>

            <div className="mt-8 grid gap-8 md:mt-10 md:grid-cols-2 md:items-start lg:gap-10">
            <img
                src={service.image}
                alt={service.name}
                className="h-72 w-full rounded-lg object-cover sm:h-96 md:h-[420px]"
            />

            <div>
                <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
                    <h1 className="font-display text-4xl font-black uppercase tracking-wide sm:text-5xl">
                    {service.name}
                    </h1>

                    <Link
                    to="/#contacto"
                    className="shrink-0 rounded bg-yellow-400 px-7 py-4 font-bold uppercase tracking-wide text-black transition hover:bg-yellow-300 sm:px-8"
                    >
                    Consultar
                    </Link>
                </div>

                <p className="mt-6 whitespace-pre-line text-base leading-relaxed opacity-85 sm:text-lg">
                {service.detail}
                </p>
            </div>
            </div>
        </div>
        </section>
    );
    }

    export default ServiceDetail;
