import { useEffect, useRef } from "react";
import fondobox from "../assets/images/box/box.jpg";
import logoAlma from "../assets/images/box/LOGO_ALMA_blanco_transparente.png";
import videoBox from "../assets/images/box/videobox.mp4";

function Hero() {
  const backgroundVideoRef = useRef(null);
  const featureVideoRef = useRef(null);

  useEffect(() => {
    const backgroundVideo = backgroundVideoRef.current;
    const featureVideo = featureVideoRef.current;

    if (!backgroundVideo || !featureVideo) {
      return undefined;
    }

    const syncFeatureVideo = () => {
      const timeGap = Math.abs(
        featureVideo.currentTime - backgroundVideo.currentTime,
      );

      if (timeGap > 0.08) {
        featureVideo.currentTime = backgroundVideo.currentTime;
      }

      if (backgroundVideo.paused && !featureVideo.paused) {
        featureVideo.pause();
      }

      if (!backgroundVideo.paused && featureVideo.paused) {
        featureVideo.play().catch(() => {});
      }
    };

    const syncInterval = window.setInterval(syncFeatureVideo, 500);

    backgroundVideo.addEventListener("play", syncFeatureVideo);
    backgroundVideo.addEventListener("seeked", syncFeatureVideo);
    backgroundVideo.addEventListener("timeupdate", syncFeatureVideo);

    return () => {
      window.clearInterval(syncInterval);
      backgroundVideo.removeEventListener("play", syncFeatureVideo);
      backgroundVideo.removeEventListener("seeked", syncFeatureVideo);
      backgroundVideo.removeEventListener("timeupdate", syncFeatureVideo);
    };
  }, []);

  return (
    <header className="relative min-h-[100svh] w-full overflow-hidden bg-black">
      <video
        ref={backgroundVideoRef}
        className="absolute inset-0 h-full w-full object-cover opacity-75 md:scale-105 md:opacity-55 md:blur-[2px] xl:opacity-45 xl:blur-sm"
        src={videoBox}
        poster={fondobox}
        autoPlay
        muted
        loop
        playsInline
      />

      <video
        ref={featureVideoRef}
        className="pointer-events-none absolute right-[9vw] top-1/2 hidden h-[72vh] max-h-[700px] w-auto -translate-y-1/2 rounded-lg border border-white/10 object-cover shadow-2xl xl:block"
        src={videoBox}
        poster={fondobox}
        autoPlay
        muted
        loop
        playsInline
      />

      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/65 to-black/95 xl:bg-gradient-to-r xl:from-black xl:via-black/80 xl:to-black/25" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col items-center justify-center px-4 pt-20 text-center sm:px-6 xl:items-start xl:text-left">
        <img
          src={logoAlma}
          alt="ALMA Training Club"
          className="w-56 max-w-[78vw] sm:w-72 lg:w-80 xl:w-96"
        />

        <p className="mt-7 max-w-xl text-lg font-light italic leading-relaxed sm:text-xl md:text-2xl xl:max-w-lg">
          Entren&aacute; fuerte. Movete mejor. Constru&iacute; tu mejor versi&oacute;n.
        </p>

        <a
          href="#contacto"
          className="mt-9 rounded bg-yellow-400 px-7 py-4 text-base font-bold uppercase tracking-wide text-black transition hover:bg-yellow-300 sm:px-8 sm:text-lg"
        >
          Empez&aacute; hoy
        </a>
      </div>
    </header>
  );
}

export default Hero;
