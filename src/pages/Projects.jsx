
import React, { useState, useRef, useEffect } from "react";
import gsap from "gsap";

/* =========================
   LIFE AT AMAN DATA
========================= */

const benefits = [
  "Building modern and responsive websites",
  "Working with WordPress, Shopify and React",
  "Learning new technologies every day",
  "Turning creative ideas into real projects",
  "Writing clean and reusable code",
  "Improving website performance and user experience",
];

const workImages = [
  {
    src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=800&q=85",
    alt: "Modern creative office",
  },
  {
    src: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=800&q=85",
    alt: "Creative team collaboration",
  },
  {
    src: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=85",
    alt: "Contemporary workspace",
  },
  {
    src: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=85",
    alt: "Team brainstorming",
  },
  {
    src: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=85",
    alt: "Minimal desk setup",
  },
];

/* =========================
   PROJECT DATA
========================= */

const projects = [
  {
    year: "2025",
    client: "WORDPRESS",
    project: "Modern digital experiences",
    services: "WordPress · Elementor",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=85",
    link: "#",
  },
  {
    year: "2025",
    client: "SHOPIFY",
    project: "E-commerce made simple",
    services: "Shopify · Liquid",
    image:
      "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=1000&q=85",
    link: "#",
  },
  {
    year: "2026",
    client: "REACT JS",
    project: "Interfaces built for people",
    services: "React · Tailwind CSS",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=85",
    link: "#",
  },
  {
    year: "2024",
    client: "WEB DESIGN",
    project: "Design with purpose",
    services: "UI · Frontend Development",
    image:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1000&q=85",
    link: "#",
  },
];

/* =========================
   MAIN COMPONENT
========================= */

const PortfolioSections = () => {
  const [activeProject, setActiveProject] = useState(null);

  const projectsContainerRef = useRef(null);
  const previewRef = useRef(null);
  const previewImageRef = useRef(null);

  const moveX = useRef(null);
  const moveY = useRef(null);

  /* =========================
     GSAP INITIAL ANIMATION
  ========================= */

  useEffect(() => {
    if (!previewRef.current) return;

    const preview = previewRef.current;

    gsap.set(preview, {
      xPercent: -50,
      yPercent: -50,
      scale: 0.75,
      autoAlpha: 0,
    });

    moveX.current = gsap.quickTo(preview, "x", {
      duration: 0.45,
      ease: "power3.out",
    });

    moveY.current = gsap.quickTo(preview, "y", {
      duration: 0.45,
      ease: "power3.out",
    });

    return () => {
      gsap.killTweensOf(preview);
      moveX.current = null;
      moveY.current = null;
    };
  }, []);

  /* =========================
     GSAP IMAGE TRANSITION
  ========================= */

  useEffect(() => {
    if (activeProject === null || !previewImageRef.current) return;

    gsap.fromTo(
      previewImageRef.current,
      {
        scale: 1.15,
        opacity: 0.5,
      },
      {
        scale: 1,
        opacity: 1,
        duration: 0.6,
        ease: "power3.out",
      }
    );
  }, [activeProject]);

  /* =========================
     CURSOR MOVEMENT
  ========================= */

  const handleProjectMouseMove = (e) => {
    if (!projectsContainerRef.current) return;

    const rect =
      projectsContainerRef.current.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    moveX.current?.(x);
    moveY.current?.(y);
  };

  /* =========================
     PROJECT HOVER
  ========================= */

  const handleProjectEnter = (index, e) => {
    setActiveProject(index);
    handleProjectMouseMove(e);

    if (previewRef.current) {
      gsap.to(previewRef.current, {
        autoAlpha: 1,
        scale: 1,
        duration: 0.45,
        ease: "back.out(1.5)",
        overwrite: "auto",
      });
    }
  };

  const handleProjectLeave = () => {
    setActiveProject(null);

    if (previewRef.current) {
      gsap.to(previewRef.current, {
        autoAlpha: 0,
        scale: 0.75,
        duration: 0.35,
        ease: "power3.inOut",
        overwrite: "auto",
      });
    }
  };

  return (

    <main className="overflow-hidden bg-[#09090b] text-white">

      {/* =================================
          01. LIFE AT AMAN
      ================================= */}

      <section
        id="life-at-work"
        className="relative px-5 py-24 sm:px-8 lg:px-14 lg:pt-32"
      >
        {/* Background Glow */}
        <div className="pointer-events-none absolute -right-40 top-20 h-[450px] w-[450px] rounded-full bg-orange-600/[0.07] blur-[140px]" />

        <div className="relative mx-auto max-w-[1450px]">

          {/* Main Layout */}
          <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">

            {/* LEFT CONTENT */}
            <div>

              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-400/20 bg-orange-400/[0.07] px-4 py-2">
                <span className="h-2 w-2 rounded-full bg-orange-400" />
                <span className="text-[10px] font-semibold tracking-wider text-orange-200">
                  CREATIVE MIND, DEVELOPER'S HEART
                </span>
              </div>

              <h2 className="max-w-[650px] text-[clamp(2.8rem,5.5vw,5.3rem)] font-bold leading-[0.98] tracking-[-0.075em]">
                Good work comes
                <br />
                from{" "}
                <span className="font-serif font-normal italic text-[#efa994]">
                  good ideas.
                </span>
              </h2>

              <p className="mt-8 max-w-[480px] text-sm leading-8 text-zinc-400 sm:text-base">
                I'm Aman, a Web Developer passionate about creating
                modern digital experiences. I enjoy turning ideas into
                functional websites through thoughtful design, clean
                code, and continuous learning.
              </p>

              {/* Benefits List */}
              <div className="mt-10 border-t border-white/10">
                {benefits.map((benefit, index) => (
                  <div
                    key={index}
                    className="group flex items-center gap-4 border-b border-white/10 py-4 transition-all duration-300 hover:translate-x-2"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-orange-400/10 text-xs text-[#ff7657] transition-all duration-300 group-hover:bg-[#ff7657] group-hover:text-white">
                      ✦
                    </span>

                    <span className="text-xs font-medium text-zinc-400 transition-colors duration-300 group-hover:text-white sm:text-sm">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT IMAGE GALLERY */}
            
<div className="relative mt-12 flex min-h-[550px] items-center justify-center lg:mt-0 lg:min-h-[700px]">

  {/* Gallery Background Glow */}
  <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-600/10 blur-[100px]" />

  <div className="relative grid w-full grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">

    {/* First Column */}
    <div className="flex flex-col gap-4">

      {/* Image 1 */}
      <div className="group relative h-[230px] overflow-hidden rounded-[22px] border border-white/10 sm:h-[280px]">
        <img
          src={workImages[0].src}
          alt={workImages[0].alt}
          className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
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

      {/* Image 2 */}
      <div className="group relative h-[175px] overflow-hidden rounded-[22px] border border-white/10 sm:h-[205px]">
        <img
          src={workImages[3].src}
          alt={workImages[3].alt}
          className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-red-700/30 mix-blend-color transition-opacity duration-700 group-hover:opacity-0" />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_10%,rgba(255,150,90,0.55),transparent_45%)] transition-opacity duration-700 group-hover:opacity-0" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#a00020]/70 via-red-600/10 to-orange-400/20 transition-opacity duration-700 group-hover:opacity-0" />

        <div className="absolute inset-0 bg-black/20 transition-opacity duration-700 group-hover:opacity-0" />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.45)_100%)] transition-opacity duration-700 group-hover:opacity-0" />
      </div>

    </div>

    {/* Middle Column */}
    <div className="flex flex-col gap-4 pt-12 sm:pt-16">

      {/* Image 3 */}
      <div className="group relative h-[160px] overflow-hidden rounded-[22px] border border-white/10 sm:h-[180px]">
        <img
          src={workImages[1].src}
          alt={workImages[1].alt}
          className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-red-700/30 mix-blend-color transition-opacity duration-700 group-hover:opacity-0" />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_10%,rgba(255,150,90,0.55),transparent_45%)] transition-opacity duration-700 group-hover:opacity-0" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#a00020]/70 via-red-600/10 to-orange-400/20 transition-opacity duration-700 group-hover:opacity-0" />

        <div className="absolute inset-0 bg-black/20 transition-opacity duration-700 group-hover:opacity-0" />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.45)_100%)] transition-opacity duration-700 group-hover:opacity-0" />
      </div>

      {/* Image 4 */}
      <div className="group relative h-[230px] overflow-hidden rounded-[22px] border border-white/10 sm:h-[280px]">
        <img
          src={workImages[4].src}
          alt={workImages[4].alt}
          className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-red-700/30 mix-blend-color transition-opacity duration-700 group-hover:opacity-0" />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_10%,rgba(255,150,90,0.55),transparent_45%)] transition-opacity duration-700 group-hover:opacity-0" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#a00020]/70 via-red-600/10 to-orange-400/20 transition-opacity duration-700 group-hover:opacity-0" />

        <div className="absolute inset-0 bg-black/20 transition-opacity duration-700 group-hover:opacity-0" />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.45)_100%)] transition-opacity duration-700 group-hover:opacity-0" />
      </div>

    </div>

    {/* Third Column */}
    <div className="col-span-2 hidden flex-col gap-4 pt-8 sm:col-span-1 sm:flex">

      {/* Image 5 */}
      <div className="group relative h-[280px] overflow-hidden rounded-[22px] border border-white/10">
        <img
          src={workImages[2].src}
          alt={workImages[2].alt}
          className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-red-700/30 mix-blend-color transition-opacity duration-700 group-hover:opacity-0" />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_10%,rgba(255,150,90,0.55),transparent_45%)] transition-opacity duration-700 group-hover:opacity-0" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#a00020]/70 via-red-600/10 to-orange-400/20 transition-opacity duration-700 group-hover:opacity-0" />

        <div className="absolute inset-0 bg-black/20 transition-opacity duration-700 group-hover:opacity-0" />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.45)_100%)] transition-opacity duration-700 group-hover:opacity-0" />
      </div>

      {/* My Approach Card */}
      <div className="rounded-2xl border border-orange-400/20 bg-gradient-to-br from-orange-400/10 to-transparent p-5">
        <p className="text-[10px] font-bold uppercase tracking-[2px] text-orange-300">
          My Approach
        </p>

        <p className="mt-3 text-sm font-semibold leading-6 text-zinc-200">
          Think creatively. Build thoughtfully. Keep improving.
        </p>
      </div>

    </div>

  </div>

  {/* Floating Badge */}
  <div className="absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-[#171517] px-5 py-4 shadow-2xl sm:-left-8">
    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/15 text-xl text-orange-400">
      ✳
    </div>

    <div>
      <p className="text-xs font-bold text-white">
        Always Creating
      </p>

      <p className="mt-1 text-[10px] text-zinc-500">
        One idea at a time
      </p>
    </div>
  </div>

</div>

          </div>
        </div>
      </section>

      {/* =================================
          02. SELECTED PROJECTS
      ================================= */}

      <section
        id="projects"
        className="relative overflow-hidden px-5 py-10 sm:px-8 lg:px-14 lg:pb-16"
      >
        {/* Background Glow */}
        <div className="pointer-events-none absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-red-950/20 blur-[140px]" />

        <div className="relative mx-auto max-w-[1450px]">

          {/* Section Label */}
          <div className="mb-16 flex items-center gap-4 pt-6">
            <span className="text-[11px] font-bold tracking-[2px] text-[#ff7657]">
              (02)
            </span>

            <span className="whitespace-nowrap text-[10px] font-bold uppercase tracking-[2px] text-zinc-400">
              Selected Work
            </span>

            <div className="h-px flex-1 bg-white/10" />

            <span className="whitespace-nowrap text-[10px] font-bold tracking-[2px] text-zinc-500">
              MY PROJECTS
            </span>
          </div>

          {/* Projects Heading */}
          <div className="mb-16 grid grid-cols-1 items-end gap-8 md:grid-cols-12">

            <div className="md:col-span-8">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[3px] text-orange-400">
                A collection of my work
              </p>

              <h2 className="text-[clamp(3rem,7vw,6.5rem)] font-bold leading-[0.9] tracking-[-0.08em]">
                Ideas into
                <br />
                <span className="font-serif font-normal italic text-[#efa994]">
                  experiences.
                </span>
              </h2>
            </div>

            <div className="md:col-span-4 md:pb-2">
              <p className="max-w-[350px] text-sm leading-7 text-zinc-400">
                A selection of websites and digital experiences I've
                worked on. Each project is an opportunity to solve a
                problem and create something meaningful.
              </p>
            </div>
          </div>

          {/* Table Header */}
          <div className="grid grid-cols-[13%_1fr_40px] items-center gap-3 border-b border-white/15 px-3 py-4 text-[10px] font-bold tracking-[1.5px] text-zinc-500 md:grid-cols-[8%_22%_1fr_24%_40px] md:gap-5">
            <span>YEAR</span>
            <span className="hidden md:block">CLIENT</span>
            <span className="hidden md:block">PROJECT</span>
            <span className="hidden md:block">SERVICES</span>
            <span className="md:hidden">PROJECT</span>
            <span />
          </div>

          {/* Project Rows + Cursor Preview */}
          <div
            ref={projectsContainerRef}
            className="relative"
            onMouseLeave={handleProjectLeave}
          >
            {projects.map((item, index) => (
              <a
                href={item.link}
                key={index}
                onMouseEnter={(e) => handleProjectEnter(index, e)}
                onMouseMove={handleProjectMouseMove}
                onFocus={() => setActiveProject(index)}
                onBlur={handleProjectLeave}
                className={`group relative grid min-h-[85px] grid-cols-[13%_1fr_40px] items-center gap-3 border-b border-white/10 px-3 py-4 transition-all duration-500 md:grid-cols-[8%_22%_1fr_24%_40px] md:gap-5 ${
                  activeProject === index
                    ? "bg-gradient-to-r from-orange-500/15 via-orange-500/[0.05] to-transparent"
                    : "hover:bg-white/[0.02]"
                }`}
              >
                {/* Year */}
                <span
                  className={`text-[11px] font-semibold transition-colors duration-300 ${
                    activeProject === index
                      ? "text-orange-300"
                      : "text-zinc-600"
                  }`}
                >
                  {item.year}
                </span>

                {/* Client */}
                <span
                  className={`hidden text-[11px] font-bold tracking-wider transition-colors duration-300 md:block ${
                    activeProject === index
                      ? "text-orange-200"
                      : "text-zinc-500"
                  }`}
                >
                  {item.client}
                </span>

                {/* Project */}
                <span
                  className={`text-sm font-bold tracking-tight transition-colors duration-300 sm:text-base lg:text-xl ${
                    activeProject === index
                      ? "text-[#efa994]"
                      : "text-zinc-500"
                  }`}
                >
                  {item.project}
                </span>

                {/* Services */}
                <span
                  className={`hidden text-[11px] font-medium transition-colors duration-300 md:block ${
                    activeProject === index
                      ? "text-zinc-200"
                      : "text-zinc-600"
                  }`}
                >
                  {item.services}
                </span>

                {/* Arrow */}
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full border text-sm transition-all duration-300 ${
                    activeProject === index
                      ? "rotate-45 border-[#ff6849] bg-[#ff6849] text-white"
                      : "border-white/10 text-zinc-500 group-hover:border-orange-400 group-hover:text-orange-300"
                  }`}
                >
                  ↗
                </span>
              </a>
            ))}

            {/* GSAP Cursor Following Image */}
            <div
              ref={previewRef}
              className="pointer-events-none absolute left-0 top-0 z-30 hidden h-[175px] w-[235px] overflow-hidden rounded-2xl border border-white/20 bg-[#171517] shadow-2xl shadow-black/60 md:block"
            >
              {activeProject !== null && (
                <>
                  <img
                    ref={previewImageRef}
                    src={projects[activeProject].image}
                    alt={`${projects[activeProject].client} project preview`}
                    className="h-full w-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                  <div className="absolute bottom-3 left-3">
                    <span className="rounded-full border border-white/20 bg-black/40 px-3 py-1 text-[9px] font-semibold tracking-wider text-white backdrop-blur-md">
                      {projects[activeProject].client}
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Bottom Note */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-[10px] font-medium tracking-wider text-zinc-500">
              MORE IDEAS. MORE POSSIBILITIES.
            </p>

            <a
              href="#contact"
              className="group inline-flex items-center gap-3 text-xs font-semibold text-orange-300 transition-colors hover:text-white"
            >
              Have a project in mind?
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                ↗
              </span>
            </a>
          </div>

        </div>
      </section>
    </main>
  );
};

export default PortfolioSections;
