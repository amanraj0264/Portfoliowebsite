
import { useState } from "react";
import Header from "../components/Header";

import {
  HiArrowNarrowUp,
  HiPlay,
  HiPlus,
  HiArrowRight,
} from "react-icons/hi";
import ProjectStack from "../components/Home/ProjectStack";
import MoreProjects from "../components/Home/MoreProjects";
import Skills from "../components/Home/Skills";
import Experiences from "../components/Home/Experiences";

const Home = () => {
  const [active, setActive] = useState(0);


  const features = [
    {
      title: "WordPress Development",
      desc: "I build and customize WordPress websites using Elementor, Elementor Pro, custom themes, ACF, and WooCommerce."
    },
    {
      title: "Front-End Development",
      desc: "I use HTML, CSS, JavaScript, Tailwind CSS, Bootstrap, and React.js to create responsive and interactive user interfaces."
    },
    {
      title: "CMS & E-commerce",
      desc: "I work with multiple CMS platforms, including WordPress, Shopify, Wix, and Squarespace, to build and manage business websites and online stores."
    },
    {
      title: "Hosting & Website Migration",
      desc: "I handle cPanel, domain and hosting setup, SSL configuration, website migration, database management, and website backups."
    }
  ];



  const methodGroups = [
    {
      category: "CMS & PLATFORMS",
      tools: ["WordPress", "Shopify", "Wix", "Squarespace"],
    },
    {
      category: "FRONT-END DEVELOPMENT",
      tools: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS", "Bootstrap"],
    },
    {
      category: "DEVELOPMENT",
      tools: ["React.js", "MySQL", "REST API", "Core PHP"],
    },
    {
      category: "TOOLS & MORE",
      tools: ["Git & GitHub", "VS Code", "Figma", "GSAP"],
    },
  ];

  return (
    <>
      {/* ================= HERO SECTION START ================= */}

      <main className="relative min-h-screen w-full overflow-hidden bg-[#100607] text-white">

        {/* Background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_55%_35%,rgba(164,28,33,0.55),transparent_55%),radial-gradient(ellipse_at_85%_70%,rgba(100,0,10,0.45),transparent_45%)]" />

        {/* Smoke Background */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-screen"
          style={{ backgroundImage: "url('/images/smoke-bg.jpg')" }}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-[#26090c]/35 to-black/65" />



        {/* Hero Content */}
        <section className="relative z-10 mx-auto grid min-h-screen max-w-[1450px] grid-cols-1 items-center px-6 pb-12 pt-28 md:px-0 lg:grid-cols-[50%_50%] lg:pt-20">

          {/* LEFT CONTENT */}
          <div className="relative z-30 max-w-[580px]">

            {/* Badge */}
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2.5 backdrop-blur-xl">

              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />

              <span className="text-xs font-semibold text-white/75">
                Available for new opportunities
              </span>

            </div>

            {/* Heading */}
            <h1 className="font-bricolage text-[48px] font-bold leading-[1.02] tracking-[-2.5px] sm:text-[62px] lg:text-[66px] xl:text-[76px]">

              I build digital
              <br />

              experiences{" "}
              <span className="font-playfair font-normal italic text-[#ffb7a5]">
                that
              </span>
              <br />

              <span className="relative inline-block font-playfair font-normal italic text-[#ff543e]">

                stand out.

                <span className="absolute -bottom-1 left-0 h-[3px] w-full rotate-[-3deg] rounded-full bg-[#ff543e]" />

              </span>

            </h1>

            {/* Description */}
            <p className="mt-8 max-w-[490px] font-dm text-[15px] leading-[1.75] text-white/65 sm:text-base">

              I'm a creative Front-End Developer passionate about building
              modern websites and meaningful digital experiences. I combine
              thoughtful design, clean code, and modern technologies to turn
              ideas into beautiful, responsive, and engaging websites.

            </p>

            {/* Buttons */}
            <div className="mt-7 flex flex-wrap items-center md:gap-4 gap-2">

              <a
                href="/projects"
                className="group flex items-center gap-5 rounded-full bg-gradient-to-r from-[#ff562e] to-[#ed172c] py-1.5 pl-7 pr-1.5 font-dm text-sm font-bold transition duration-300 hover:scale-105"
              >

                Start a project

                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#d8292e] transition group-hover:rotate-45">
                  <HiArrowNarrowUp size={23} />
                </span>

              </a>


              <a
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-full border border-[#e9a58f]/40 bg-transparent py-1.5 pl-6 pr-1.5 font-dm text-sm font-bold text-white transition-all duration-300 hover:bg-[#e9a58f] hover:text-[#090909]"
              >
                <span>Contact Us</span>

                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#e9a58f] text-[#090909] transition-all duration-300 group-hover:bg-[#090909] group-hover:text-[#e9a58f]">
                  <HiArrowRight size={20} />
                </span>
              </a>


            </div>

            {/* Reviews */}
            <div className="mt-7 flex items-center gap-4">

              <div className="flex -space-x-3">

                <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#260b0d] bg-orange-400 text-[11px] font-bold text-black">
                  SR
                </span>

                <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#260b0d] bg-rose-500 text-[11px] font-bold text-black">
                  MK
                </span>

                <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#260b0d] bg-orange-200 text-[11px] font-bold text-black">
                  AL
                </span>

                <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#260b0d] bg-white text-black">
                  <HiPlus size={19} />
                </span>

              </div>

              <div className="font-dm">
                <p className="text-sm font-bold">
                  Front-End Developer
                </p>
                <p className="text-xs leading-5 text-white/60">
                  Creative design & development
                </p>
              </div>

            </div>

          </div>

          {/* RIGHT IMAGE */}

          <div className="relative mt-8 flex min-h-[400px] items-center justify-center md:min-h-[450px] lg:mt-0 lg:min-h-[700px]">

            {/* Outer Circle */}
            <div className="absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20 sm:h-[470px] sm:w-[470px] lg:h-[570px] lg:w-[570px]">

              {/* Image Container */}
              <div className="group absolute inset-3 overflow-hidden rounded-full border border-white/10 bg-gradient-to-br from-[#b75c42] via-[#8e1726] to-[#210509]">

                {/* Profile Image */}
                <img
                  src="/images/home/Aman_Kumar.png"
                  alt="Creative studio portrait"
                  className="h-full w-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105"
                />

                {/* Red Color Overlay */}
                <div className="absolute inset-0 bg-red-700/30 mix-blend-color transition-opacity duration-700 group-hover:opacity-0" />

                {/* Orange Light */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_10%,rgba(255,150,90,0.55),transparent_45%)] transition-opacity duration-700 group-hover:opacity-0" />

                {/* Orange / Red Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#a00020]/70 via-red-600/10 to-orange-400/20 transition-opacity duration-700 group-hover:opacity-0" />

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/20 transition-opacity duration-700 group-hover:opacity-0" />

                {/* Vignette */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.45)_100%)] transition-opacity duration-700 group-hover:opacity-0" />

              </div>
            </div>
          </div>


        </section>

      </main>

      {/* ================= HERO SECTION END ================= */}


      {/* ================= ABOUT SECTION START ================= */}

      <section className="relative w-full overflow-hidden bg-[#0b0b0d] px-5 md:py-24 py-10 text-white md:px-12 lg:px-16">

        <div className="mx-auto max-w-[1450px]">

          {/* Top Label */}
          <div className="flex items-center gap-4">

            <span className="whitespace-nowrap text-[9px] uppercase tracking-[2px] text-white/50">
              01 / About ME
            </span>

            <div className="h-px flex-1 bg-white/15" />

            <span className="hidden text-[9px] uppercase tracking-[2px] text-white/40 sm:block">
              Creative Developer — Worldwide
            </span>

          </div>

          {/* About Heading */}
          <h2 className="mt-12 max-w-[1150px] font-bricolage text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">

            I'm a{" "}
            <span className="font-playfair font-normal italic text-[#e9a995]">
              creative developer
            </span>

            <span className="mx-2 inline-block h-8 w-20 -translate-y-1 rounded-full bg-gradient-to-r from-orange-400 to-red-600 align-middle" />

            who transforms ideas into beautiful digital experiences people{" "}
            <span className="font-playfair font-normal italic text-[#e9a995]">
              remember
            </span>

            <span className="text-red-500"> ✦</span>

          </h2>

          {/* About Grid */}
          <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 ">


            {/* LEFT VISUAL */}

            <div className="group relative flex min-h-[480px] items-center justify-center overflow-hidden rounded-3xl border border-white/15 bg-[#100e11]">

              {/* Profile Image */}
              <img
                src="/images/Man.png"
                alt="Creative studio portrait"
                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />

              {/* Orange / Red Color Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-600/40 via-red-700/20 to-black/50 opacity-100 transition-opacity duration-700 group-hover:opacity-0" />

              {/* Dark Bottom Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/10" />

              {/* Background Grid */}
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)",
                  backgroundSize: "55px 55px",
                }}
              />

              {/* Name and Designation */}
              <div className="absolute bottom-0 left-0 w-full border-t border-white/20 bg-black/20 px-5 py-5 backdrop-blur-sm">

                <h3 className="text-center text-4xl font-bold uppercase tracking-tight text-[#ff704c] sm:text-5xl">
                  Aman Kumar
                </h3>

                <h4 className="mt-2 text-center text-xl font-semibold uppercase tracking-[4px] text-white/90">
                  Web Developer
                </h4>

              </div>

            </div>



            {/* RIGHT CONTENT */}
            <div className="flex flex-col justify-center">

              <p className="mb-10 max-w-[480px] font-dm text-sm leading-7 text-white/55 text-[15px]">

                I'm a Front-End Developer focused on creating modern,
                responsive and user-friendly websites. I enjoy turning
                creative ideas into clean designs and functional
                digital experiences using modern web technologies.

              </p>

              {/* Accordion */}
              <div className="border-t border-white/15">

                {features.map((item, index) => (

                  <div key={item.title} className="border-b border-white/15">

                    <button
                      onClick={() => setActive(active === index ? -1 : index)}
                      className="flex w-full items-center gap-5 py-6 text-left"
                    >

                      <span className="text-[18px] font-bold text-orange-500 ">
                        0{index + 1}
                      </span>

                      <span className="flex-1 font-bricolage text-xl font-semibold">
                        {item.title}
                      </span>

                      <span className={`flex h-8 w-8 items-center justify-center rounded-full border border-white/20 transition ${active === index ? "rotate-45 bg-gradient-to-br from-orange-500 to-red-600" : ""
                        }`}>
                        <HiPlus size={17} />
                      </span>

                    </button>

                    {active === index && (

                      <p className="max-w-[430px] pb-6 pl-9 font-dm text-sm leading-6 text-white/50">
                        {item.desc}
                      </p>

                    )}

                  </div>

                ))}

              </div>

              {/* Statistics */}
              <div className="mt-10 grid grid-cols-3 gap-4">

                <div>
                  <h3 className="text-3xl font-bold sm:text-4xl">
                    2<span className="text-3xl text-orange-500">+</span>
                  </h3>
                  <p className="mt-2 text-[14px] text-white/50">
                    Years Experience
                  </p>
                </div>

                <div className="border-l border-white/15 pl-4">
                  <h3 className="text-3xl font-bold sm:text-4xl">
                    20<span className="text-3xl text-orange-500">+</span>
                  </h3>
                  <p className="mt-2 text-[14px] text-white/50">
                    Projects Worked
                  </p>
                </div>

                <div className="border-l border-white/15 pl-4">
                  <h3 className="text-3xl font-bold sm:text-4xl">
                    10<span className="text-3xl text-orange-500">+</span>
                  </h3>
                  <p className="mt-2 text-[14px] text-white/50">
                    Technologies
                  </p>
                </div>

              </div>

              {/* Buttons */}
              <div className="mt-9 flex flex-wrap items-center gap-6">

                <a
                  href="/about"
                  className="flex items-center gap-4 rounded-full bg-gradient-to-r from-orange-500 to-red-600 py-2 pl-5 pr-2 text-md font-bold transition hover:scale-105"
                >
                  More about me

                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-red-600">
                    <HiArrowNarrowUp size={17} />
                  </span>
                </a>

                <a
                  href="/projects"
                  className="flex items-center gap-2 text-md font-semibold  text-white/70 transition hover:text-white"
                >
                  My projects
                  <HiArrowRight size={15} />
                </a>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ================= ABOUT SECTION END ================= */}


      {/* ================= Selected Work Start ================= */}

      <section className="relative overflow-hidden bg-[#0c0b0d] px-6 py-16 text-[#f5f0eb] md:px-1 lg:px-14 lg:py-10">

        {/* Background Glow */}
        <div className="pointer-events-none absolute left-1/3 top-0 h-[400px] w-[400px] rounded-full bg-red-950/20 blur-[150px]" />

        <div className="relative z-10 mx-auto max-w-[1600px]">

          {/* Top Label */}
          <div className="flex items-center gap-4">

            <span className="text-[11px] font-semibold tracking-[2px] text-[#f47754]">
              (02)
            </span>

            <span className="whitespace-nowrap text-[10px] font-bold uppercase tracking-[2px] text-white/60">
              Selected Work
            </span>

            <div className="h-px flex-1 bg-white/20" />

            <span className="whitespace-nowrap text-[10px] font-bold tracking-[2px] text-white/60">
              2025 — 2026
            </span>

          </div>

          {/* Main Content */}
          <div className="mt-16 grid grid-cols-1 items-end gap-10 md:mt-20 md:grid-cols-12 md:gap-8">

            {/* Left Heading */}
            <div className="relative md:col-span-8">

              <h1 className="text-[clamp(42px,5vw,90px)] font-bold leading-[0.88] tracking-[-0.075em]">

                Work that{" "}

                <span className="font-serif font-normal italic tracking-[-0.06em] text-[#f3a78f]">
                  moves
                </span>

                <br />

                people.



              </h1>

            </div>

            {/* Right Description */}
            <div className="md:col-span-4 md:pb-3 lg:pb-5">

              <p className="max-w-[340px] text-sm leading-[1.9] text-white/55 md:text-[15px]">
                A few recent projects we're proud of — each one built to
                perform, not just to look good. Hover a project to see it in
                full colour.
              </p>

            </div>

          </div>

        </div>


      </section>

      <ProjectStack />
      <MoreProjects />



      {/* ================= Selected Work End ================= */}


      {/* ================= Skills Start  ================= */}

      <Skills />


      {/* ================= Skills End  ================= */}

      {/* Next Section  Start*/}
      <section className="relative z-10 flex min-h-[400px] flex-col items-center justify-center bg-[#f3eee9] px-5 py-14 text-center text-black md:min-h-[500px] md:py-20 lg:min-h-[600px] lg:py-24">

        <p className="mb-5 text-xs font-bold uppercase tracking-[3px] text-orange-600">
          What's Next?
        </p>

        <h2 className="max-w-4xl text-5xl font-bold leading-tight md:text-7xl">
          Let's create something
          <span className="text-orange-500">
            {" "}extraordinary.
          </span>
        </h2>

        <a
          href="/contact"
          className="mt-10 rounded-full bg-orange-500 px-8 py-4 font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-orange-600"
        >
          Let's Work Together →
        </a>

      </section>
      {/* Next Section  End*/}

      <Experiences />



      {/* Parallel section Start */}
      <section className="relative isolate flex min-h-[250px] items-center justify-center overflow-hidden border-b border-white/15 bg-[#0b0809] px-5 py-16 sm:min-h-[400px] sm:px-8">

        {/* Background Glow */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[350px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-800/25 blur-[130px]" />

        {/* Content */}
        <div className="relative mx-auto flex w-full max-w-[1250px] flex-col items-center text-center">

          {/* Heading */}
          <h2 className="text-[clamp(42px,8vw,100px)] font-semibold leading-[1.05] tracking-[-0.065em] text-[#f7f1ed]">

            Your project could be{" "}

            <span className="font-serif font-normal italic tracking-[-0.04em] text-[#ff6246]">
              next.
            </span>

          </h2>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6">

            {/* Primary Button */}
            <a
              href="mailto:hello@yourname.com"
              className="group inline-flex items-center gap-5 rounded-full bg-gradient-to-r from-[#ff5938] to-[#e52b37] py-[6px] pl-6 pr-[6px] text-[13px] font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,75,55,0.25)]"
            >
              Start a project

              <span className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-white text-[19px] text-[#e52b37] transition-transform duration-300 group-hover:rotate-45">
                ↗
              </span>
            </a>

            {/* Secondary Button */}
            <a
              href="/services"
              className="group inline-flex items-center gap-3 border-b border-white/20 pb-1 text-[13px] font-semibold text-white/90 transition-all duration-300 hover:border-[#ff6246] hover:text-[#ff6246]"
            >
              See what we do

              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>

          </div>

        </div>

      </section>
      {/* Parallel section End*/}

    </>
  );
};

export default Home;
