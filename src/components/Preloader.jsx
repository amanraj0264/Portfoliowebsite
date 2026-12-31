
import { useEffect, useState } from "react";
// import "./Preloader.css";

const Preloader = () => {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    let progressTimer;
    let hideTimer;
    let removeTimer;
    let started = false;

    const startLoader = () => {
      if (started) return;
      started = true;

      const duration = 1000;
      const startTime = Date.now();

      progressTimer = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const percentage = Math.min(
          Math.floor((elapsed / duration) * 100),
          100
        );

        setProgress(percentage);

        if (percentage >= 100) {
          clearInterval(progressTimer);
        }
      }, 30);

      hideTimer = setTimeout(() => {
        setProgress(100);
        setExiting(true);

        removeTimer = setTimeout(() => {
          setLoading(false);
        }, 800);
      }, duration);
    };

    if (document.readyState === "complete") {
      startLoader();
    } else {
      window.addEventListener("load", startLoader);
    }

    return () => {
      window.removeEventListener("load", startLoader);
      clearInterval(progressTimer);
      clearTimeout(hideTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!loading) return null;

  return (
    <div
      className={`preloader fixed inset-0 z-[99999] flex flex-col items-center justify-center overflow-hidden bg-[#09090b] transition-all duration-700 ${
        exiting
          ? "scale-105 opacity-0"
          : "scale-100 opacity-100"
      }`}
    >
      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-600/10 blur-[120px]" />

      <div className="relative z-10 flex flex-col items-center">

        {/* Brand Name */}
        <h1 className="mb-10 text-6xl font-black tracking-tighter text-orange-500">
          AMAN KUMAR
        </h1>

        {/* Uiverse Animated Loader */}
        <div className="uiverse-loader">

          <svg
            className="uiverse-loader__defs"
            aria-hidden="true"
          >
            <defs>
              {/* Orange and Red Gradient */}
              <linearGradient id="uiverse-gradient-b">
                <stop stopColor="#ff6b35" />
                <stop offset="1" stopColor="#ff2d00" />
              </linearGradient>

              <linearGradient
                id="uiverse-gradient-c"
                gradientTransform="rotate(90)"
              >
                <stop stopColor="#ffb347" />
                <stop offset="1" stopColor="#ff3d00" />

                <animateTransform
                  attributeName="gradientTransform"
                  type="rotate"
                  values="0;360"
                  dur="4s"
                  repeatCount="indefinite"
                />
              </linearGradient>

              <linearGradient id="uiverse-gradient-d">
                <stop stopColor="#ff3d00" />
                <stop offset="1" stopColor="#ff9a44" />
              </linearGradient>
            </defs>
          </svg>

          <svg
            className="uiverse-loader__icon"
            width="90"
            height="90"
            viewBox="0 0 100 100"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M10 50 C10 20 40 10 50 10 C70 10 90 30 90 50"
              stroke="url(#uiverse-gradient-b)"
              strokeWidth="4"
              strokeLinecap="round"
              className="uiverse-loader__dash"
            />

            <path
              d="M50 10 C70 10 90 30 90 50 C90 70 70 90 50 90"
              stroke="url(#uiverse-gradient-c)"
              strokeWidth="4"
              strokeLinecap="round"
              className="uiverse-loader__spin"
            />

            <path
              d="M50 90 C30 90 10 70 10 50"
              stroke="url(#uiverse-gradient-d)"
              strokeWidth="4"
              strokeLinecap="round"
              className="uiverse-loader__dash"
            />
          </svg>

        </div>

        {/* Developer Text */}
        <p className="mt-9 text-[10px] font-medium uppercase tracking-[5px] text-white/40">
          Creative Developer
        </p>

        {/* Progress Counter */}
        <div className="mt-12 flex w-64 items-center justify-between">

          <span className="text-[10px] uppercase tracking-[3px] text-white/40">
            Loading
          </span>

          <span className="text-sm font-semibold tracking-widest text-orange-500">
            {String(progress).padStart(2, "0")}%
          </span>

        </div>

        {/* Progress Bar */}
        <div className="mt-3 h-[2px] w-64 overflow-hidden bg-white/10">
          <div
            className="h-full bg-gradient-to-r from-orange-600 to-red-500 transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>

      </div>

      {/* Footer */}
      <div className="absolute bottom-8 text-[9px] uppercase tracking-[4px] text-white/20">
        © {new Date().getFullYear()} AMAN — All Rights Reserved
      </div>

    </div>
  );
};

export default Preloader;
