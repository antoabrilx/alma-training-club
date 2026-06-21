    import { useEffect } from "react";
    import { useLocation } from "react-router-dom";

    function ScrollToHash() {
    const location = useLocation();

    useEffect(() => {
        const headerOffset = 90;

        if (!location.hash) {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
        }

        const id = location.hash.replace("#", "");

        setTimeout(() => {
        const element = document.getElementById(id);

        if (!element) return;

        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;

        window.scrollTo({
            top: offsetPosition,
            behavior: "smooth",
        });
        }, 100);
    }, [location.pathname, location.hash]);

    return null;
    }

    export default ScrollToHash;