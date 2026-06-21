import { Link } from "react-router-dom";
import { services } from "../data/services";

function Services() {
  return (
    <section
      id="programas"
      className="border-t border-white/10 px-4 py-16 sm:px-6 sm:py-20 lg:py-24"
    >
      <h2 className="font-display text-center text-3xl font-bold uppercase tracking-wide sm:text-4xl md:text-5xl">
        Programas
      </h2>

      <div className="mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-8">
        {services.map((service) => (
          <article
            key={service.slug}
            className="overflow-hidden rounded-lg border border-white/10 bg-white/[0.02]"
          >
            <Link
              to={`/programas/${service.slug}`}
              className="group relative block h-52 overflow-hidden sm:h-56"
            >
              <img
                src={service.image}
                alt={service.name}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition duration-300 group-hover:bg-black/60">
                <span className="translate-y-2 text-sm font-bold uppercase tracking-widest text-white opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  Saber m&aacute;s...
                </span>
              </div>
            </Link>

            <div className="p-5 sm:p-6">
              <h3 className="font-bold uppercase tracking-wider">
                {service.name}
              </h3>

              <p className="mt-3 text-sm leading-relaxed opacity-80">
                {service.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Services;
