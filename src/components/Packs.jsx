import { Check, MessageCircle, Sparkles } from "lucide-react";

const whatsappNumber = "542996214932";

const packs = [
  {
    name: "Pack Inicio",
    label: "Para empezar",
    description:
      "Ideal si queres arrancar con guia, aprender la tecnica y encontrar tu ritmo dentro del box.",
    includes: [
      "Asesoramiento inicial",
      "Clases guiadas por coaches",
      "Adaptacion segun tu nivel",
      "Acompanamiento para crear el habito",
    ],
  },
  {
    name: "Pack Constancia",
    label: "Mas elegido",
    description:
      "Pensado para entrenar con continuidad, combinar disciplinas y sostener una rutina real.",
    includes: [
      "Acceso a programas de entrenamiento",
      "Seguimiento del progreso",
      "Recomendacion de horarios",
      "Comunidad ALMA para mantener la motivacion",
    ],
    featured: true,
  },
  {
    name: "Pack Performance",
    label: "Mas completo",
    description:
      "Para quienes buscan entrenar fuerte, mejorar rendimiento y aprovechar al maximo el box.",
    includes: [
      "Entrenamiento orientado a objetivos",
      "Uso de espacios y equipamiento del box",
      "Correcciones tecnicas",
      "Soporte para combinar fuerza, resistencia y movilidad",
    ],
  },
];

function Packs() {
  const whatsappMessage = encodeURIComponent(
    "Hola ALMA, quiero consultar por los packs de entrenamiento.",
  );

  return (
    <section id="packs" className="border-t border-white/10 bg-black px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.35em] text-yellow-400">
            Packs
          </span>

          <h2 className="font-display mt-4 text-3xl font-black uppercase tracking-wide sm:text-4xl md:text-5xl lg:text-6xl">
            Eleg&iacute; como quer&eacute;s entrenar
          </h2>

          <p className="mt-5 text-base leading-relaxed text-white/70 sm:text-lg">
            Cada pack se adapta a tu punto de partida, tus horarios y tus objetivos.
            Los valores se consultan directamente para recomendarte la mejor opci&oacute;n.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-14 xl:grid-cols-3">
          {packs.map((pack) => (
            <article
              key={pack.name}
              className={`relative flex h-full flex-col rounded-lg border p-5 transition sm:p-6 md:p-8 ${
                pack.featured
                  ? "border-yellow-400 bg-yellow-400 text-black shadow-2xl shadow-yellow-400/10"
                  : "border-white/10 bg-white/[0.03] hover:border-yellow-400/60 hover:bg-white/[0.06]"
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <span
                  className={`text-xs font-bold uppercase tracking-[0.25em] ${
                    pack.featured ? "text-black/70" : "text-yellow-400"
                  }`}
                >
                  {pack.label}
                </span>

                {pack.featured && <Sparkles size={22} />}
              </div>

              <h3 className="mt-5 text-2xl font-black uppercase tracking-wide">
                {pack.name}
              </h3>

              <p
                className={`mt-4 leading-relaxed ${
                  pack.featured ? "text-black/75" : "text-white/65"
                }`}
              >
                {pack.description}
              </p>

              <div className="mt-7 border-t border-current/15 pt-7">
                <p className="text-sm font-bold uppercase tracking-[0.25em]">
                  Incluye
                </p>

                <ul className="mt-5 space-y-4">
                  {pack.includes.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed">
                      <Check className="mt-0.5 shrink-0" size={18} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto pt-8">
                <p
                  className={`text-sm font-bold uppercase tracking-[0.25em] ${
                    pack.featured ? "text-black" : "text-white"
                  }`}
                >
                  Valor a consultar
                </p>

                <a
                  href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noreferrer"
                  className={`mt-5 flex items-center justify-center gap-3 rounded px-5 py-4 text-sm font-bold uppercase tracking-widest transition ${
                    pack.featured
                      ? "bg-black text-white hover:bg-zinc-900"
                      : "bg-yellow-400 text-black hover:bg-yellow-300"
                  }`}
                >
                  Consultar pack
                  <MessageCircle size={18} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Packs;
