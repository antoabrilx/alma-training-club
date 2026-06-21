    import { useState } from "react";

    const days = [
    ["lun", "Lunes"],
    ["mar", "Martes"],
    ["mie", "Miércoles"],
    ["jue", "Jueves"],
    ["vie", "Viernes"],
    ];

    const filters = [
    "all",
    "crossfit",
    "hyrox",
    "open",
    "bodybuilding",
    "funcional",
    "crossfitKids",
    ];

    const labels = {
    all: "Todos",
    crossfit: "CrossFit",
    hyrox: "Hyrox",
    open: "Open Box",
    bodybuilding: "BodyBuilding",
    funcional: "Funcional",
    crossfitKids: "CrossFit Kids",
    };

    const colors = {
    crossfit: "bg-red-500/20 text-red-400",
    hyrox: "bg-yellow-400/20 text-yellow-300",
    open: "bg-zinc-500/20 text-zinc-300",
    bodybuilding: "bg-purple-500/20 text-purple-300",
    funcional: "bg-blue-500/20 text-blue-400",
    crossfitKids: "bg-green-500/20 text-green-400",
    };

    const schedule = [
    {
        time: "07:15",
        lun: ["crossfit"],
        mar: ["crossfit"],
        mie: ["crossfit"],
        jue: ["crossfit"],
        vie: ["crossfit"],
    },
    {
        time: "08:15",
        lun: ["crossfit"],
        mar: ["crossfit"],
        mie: ["crossfit"],
        jue: ["crossfit"],
        vie: ["crossfit"],
    },
    {
        time: "09:15",
        lun: ["crossfit", "hyrox"],
        mar: ["crossfit"],
        mie: ["crossfit", "hyrox"],
        jue: ["crossfit"],
        vie: ["crossfit", "hyrox"],
    },
    {
        time: "10:15",
        lun: ["open"],
        mar: ["open"],
        mie: ["open"],
        jue: ["open"],
        vie: ["open"],
    },
    {
        time: "11:15",
        lun: ["open"],
        mar: ["open"],
        mie: ["open"],
        jue: ["open"],
        vie: ["open"],
    },
    {
        time: "12:15",
        lun: ["open"],
        mar: ["open"],
        mie: ["open"],
        jue: ["open"],
        vie: ["open"],
    },
    {
        time: "13:15",
        lun: [],
        mar: ["open"],
        mie: [],
        jue: ["open"],
        vie: [],
    },
    {
        time: "14:15",
        lun: ["crossfit"],
        mar: ["crossfit"],
        mie: ["crossfit"],
        jue: ["crossfit"],
        vie: ["crossfit"],
    },
    {
        time: "15:15",
        lun: ["crossfit", "bodybuilding", "funcional", "crossfitKids"],
        mar: ["crossfit"],
        mie: ["crossfit", "bodybuilding", "funcional", "crossfitKids"],
        jue: ["crossfit"],
        vie: ["crossfit", "bodybuilding", "funcional", "crossfitKids"],
    },
    {
        time: "16:15",
        lun: ["crossfit"],
        mar: ["crossfit", "bodybuilding"],
        mie: ["crossfit"],
        jue: ["crossfit", "bodybuilding"],
        vie: ["crossfit"],
    },
    {
        time: "17:15",
        lun: ["crossfit", "hyrox"],
        mar: ["crossfit"],
        mie: ["crossfit", "hyrox"],
        jue: ["crossfit"],
        vie: ["crossfit", "hyrox"],
    },
    {
        time: "18:15",
        lun: ["crossfit", "hyrox"],
        mar: ["crossfit", "funcional"],
        mie: ["crossfit", "hyrox"],
        jue: ["crossfit", "funcional"],
        vie: ["crossfit", "hyrox"],
    },
    {
        time: "19:15",
        lun: ["crossfit", "hyrox"],
        mar: ["crossfit", "hyrox"],
        mie: ["crossfit", "hyrox"],
        jue: ["crossfit", "hyrox"],
        vie: ["crossfit", "hyrox"],
    },
    {
        time: "20:15",
        lun: ["crossfit"],
        mar: ["crossfit"],
        mie: ["crossfit"],
        jue: ["crossfit"],
        vie: ["crossfit"],
    },
    {
        time: "21:15",
        lun: ["crossfit"],
        mar: ["crossfit"],
        mie: ["crossfit"],
        jue: ["crossfit"],
        vie: ["crossfit"],
    },
    ];

    function Schedule() {
    const [active, setActive] = useState("all");

    const visibleRows = schedule.filter((row) => {
        if (active === "all") return true;

        return days.some(([day]) => row[day].includes(active));
    });

    function getVisibleClasses(classes) {
        if (active === "all") return classes;
        return classes.filter((className) => className === active);
    }

    return (
        <section id="horarios" className="px-4 py-24 sm:px-6 sm:py-28 lg:py-32">
        <h2 className="font-display text-center text-3xl font-bold uppercase tracking-wide sm:text-4xl md:text-5xl">
            Horarios
        </h2>

        <div className="mx-auto mt-8 max-w-6xl">
            <div className="mb-8 flex gap-3 overflow-x-auto pb-2 sm:flex-wrap sm:justify-center sm:overflow-visible sm:pb-0">
            {filters.map((filter) => (
                <button
                key={filter}
                type="button"
                onClick={() => setActive(filter)}
                className={`shrink-0 rounded border border-white/20 px-4 py-2 text-sm font-semibold transition ${
                    active === filter
                    ? "bg-yellow-400 text-black"
                    : "bg-transparent text-white hover:border-yellow-400 hover:text-yellow-400"
                }`}
                >
                {labels[filter]}
                </button>
            ))}
            </div>

            <div className="overflow-x-auto rounded-lg border border-white/10">
            <table className="w-full min-w-[680px] text-xs sm:min-w-[760px] sm:text-sm">
                <thead>
                <tr className="bg-white/5 text-left text-xs uppercase tracking-wider">
                    <th className="px-4 py-3">Hora</th>

                    {days.map(([, label]) => (
                    <th key={label} className="px-4 py-3">
                        {label}
                    </th>
                    ))}
                </tr>
                </thead>

                <tbody>
                {visibleRows.map((row) => (
                    <tr key={row.time} className="border-t border-white/5">
                    <td className="px-4 py-3 font-semibold text-white/90">
                        {row.time}
                    </td>

                    {days.map(([day]) => {
                        const visibleClasses = getVisibleClasses(row[day]);

                        return (
                        <td key={day} className="px-4 py-3 align-top">
                            {visibleClasses.length > 0 ? (
                            <div className="flex flex-col gap-2">
                                {visibleClasses.map((className) => (
                                <span
                                    key={className}
                                    className={`inline-block rounded px-2 py-1 text-xs font-semibold ${colors[className]}`}
                                >
                                    {labels[className]}
                                </span>
                                ))}
                            </div>
                            ) : (
                            <span className="text-white/20">-</span>
                            )}
                        </td>
                        );
                    })}
                    </tr>
                ))}
                </tbody>
            </table>
            </div>
        </div>
        </section>
    );
    }

    export default Schedule;
