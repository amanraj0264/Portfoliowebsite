
import { useEffect, useState } from "react";
import { HiOutlineArrowUp } from "react-icons/hi";

const Footer = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  };

  const sitemap = [
    { name: "Home", link: "/" },
    { name: "About", link: "/about" },
    { name: "Projects", link: "/projects" },
    { name: "Contact", link: "/contact" },
  ];

  const socials = [
    { name: "Instagram", link: "https://instagram.com/" },
    { name: "LinkedIn", link: "https://linkedin.com/" },
    { name: "GitHub", link: "https://github.com/" },
    { name: "Behance", link: "https://behance.net/" },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#100d0e] px-5 pt-16 text-white sm:px-8 lg:px-12">

      {/* Background Glow */}
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-red-700/20 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-[1600px]">

        {/* Top Section */}
        <div className="flex flex-col justify-between gap-12 border-b border-white/15 pb-8 lg:flex-row lg:items-start">

          {/* Left Content */}
          <div>

            {/* Availability Badge */}
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-medium text-white/70">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
              Available for new projects
            </div>

            <h2 className="text-5xl font-bold leading-[0.95] tracking-[-3px] sm:text-6xl">
              Got an idea?
              <span className="mt-2 block font-serif font-normal italic text-[#ff6849]">
                Let's talk.
              </span>
            </h2>

          </div>

          {/* Right Contact */}
          <div className="lg:text-right">

            <a
              href="mailto:amanraj0264@gmail.com"
              className="break-all text-3xl font-bold tracking-[-2px] transition-colors duration-300 hover:text-[#ff6849] sm:text-4xl lg:text-[38px]"
            >
              amanraj0264@gmail.com
            </a>

            <p className="mt-4 text-xl text-white/50">
              +91 7091991408
            </p>

            <a
              href="mailto:your-email@example.com"
              className="group mt-6 inline-flex items-center gap-5 rounded-full bg-gradient-to-r from-orange-500 to-red-600 py-2 pl-6 pr-2 text-sm font-semibold transition-transform duration-300 hover:scale-105"
            >
              Start a project

              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-lg text-red-600 transition-transform duration-300 group-hover:rotate-45">
                ↗
              </span>
            </a>

          </div>

        </div>

        {/* Middle Section */}
        <div className="grid grid-cols-2 gap-10 border-b border-white/15 py-10 md:grid-cols-4 md:gap-8">

          {/* Sitemap */}
          <div>
            <h3 className="mb-6 text-[11px] font-bold uppercase tracking-[3px] text-white">
              Sitemap
            </h3>

            <ul className="space-y-3">
              {sitemap.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.link}
                    className="text-sm text-white transition-all duration-300 hover:pl-2 hover:text-[#ff6849]"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h3 className="mb-6 text-[11px] font-bold uppercase tracking-[3px] text-white">
              Socials
            </h3>

            <ul className="space-y-3">
              {socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-sm text-white transition-colors duration-300 hover:text-[#ff6849]"
                  >
                    {social.name}
                    <span className="text-xs text-[#ff6849] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio */}
          <div>
            <h3 className="mb-6 text-[11px] font-bold uppercase tracking-[3px] text-white ">
              Studio
            </h3>

            <div className="space-y-2 text-sm leading-6 text-white ">
              <p>Ghaziabad, Uttar Pradesh</p>
              <p>India</p>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Ghaziabad+Uttar+Pradesh"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 border-b border-white/20 pb-1 text-sm font-semibold transition-colors duration-300 hover:border-[#ff6849] hover:text-[#ff6849]"
            >
              Get directions
              <span>→</span>
            </a>
          </div>

          {/* Local Time */}
          <div>
            <h3 className="mb-6 text-[11px] font-bold uppercase tracking-[3px] text-white/40">
              Local Time
            </h3>

            <div className="whitespace-nowrap text-4xl font-bold tracking-[-2px] sm:text-5xl">
              {formatTime(time)}
              <span className="text-[#ff6849]">:{String(time.getSeconds()).padStart(2, "0")}</span>
            </div>

            <p className="mt-4 flex items-center gap-2 text-xs text-white/50">
              <span className="h-2 w-2 rounded-full bg-green-400" />
              Available for work
            </p>
          </div>

        </div>

        {/* Big Brand Name */}
        <div className="relative flex justify-center overflow-hidden pt-12 sm:pt-16">

          <h2 className=" capitalize select-none bg-gradient-to-b from-[#ffe1c6] via-[#ff9b67] to-[#ff3c25] bg-clip-text text-[25vw] font-black leading-[0.8] tracking-[-0.09em] text-transparent sm:text-[22vw] lg:text-[10vw]">
            Aman kumar
          </h2>

        </div>

        {/* Bottom Copyright */}
        <div className="flex flex-col justify-between gap-3 border-t border-white/10 py-6 text-[10px] uppercase tracking-[2px] text-white sm:flex-row sm:items-center">

          <p>© {new Date().getFullYear()} AMAN. All Rights Reserved.</p>

          <p>Designed & Developed with Aman Kumar.</p>




          <a
  href="#top"
  className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#ff6849] text-[#ff6849] transition-all duration-300 hover:bg-[#ff6849] hover:text-white"
>
  <HiOutlineArrowUp size={20} />
</a>


        </div>

      </div>
    </footer>
  );
};

export default Footer;
