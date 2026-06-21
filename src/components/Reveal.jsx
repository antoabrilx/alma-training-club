    import { useEffect, useRef, useState } from "react";

    function Reveal({ children, delay = 0 }) {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const element = ref.current;

        const observer = new IntersectionObserver(
        ([entry]) => {
            if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
            }
        },
        {
            threshold: 0.15,
        }
        );

        if (element) observer.observe(element);

        return () => {
        if (element) observer.unobserve(element);
        };
    }, []);

    return (
        <div
        ref={ref}
        style={{ transitionDelay: `${delay}ms` }}
        className={`transition-all duration-700 ease-out ${
            visible
            ? "translate-y-0 opacity-100"
            : "translate-y-8 opacity-0"
        }`}
        >
        {children}
        </div>
    );
    }

    export default Reveal;