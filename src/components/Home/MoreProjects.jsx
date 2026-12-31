
import { useEffect, useRef } from "react";
import gsap from "gsap";

const projects = [
  {
    name: "Sonora",
    category: "Audio · E-commerce",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=90",
    link: "/projects/sonora",
  },
  {
    name: "Tempo",
    category: "Wearables · Product site",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=90",
    link: "/projects/tempo",
  },
  {
    name: "Kiln Coffee",
    category: "Café · Identity",
    image:
      "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=900&q=90",
    link: "/projects/kiln-coffee",
  },
  {
    name: "Threadline",
    category: "Fashion · Shopify",
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=90",
    link: "/projects/threadline",
  },
  {
    name: "Casa Nido",
    category: "Interior · Architecture",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=90",
    link: "/projects/casa-nido",
  },
  {
    name: "Form Studio",
    category: "Design · Branding",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=90",
    link: "/projects/form-studio",
  },
];

const MoreProjects = () => {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const tweenRef = useRef(null);
  const isHovered = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".project-card");
      const originalCount = projects.length;

      if (cards.length <= originalCount) return;

      const firstCard = cards[0];
      const lastOriginalCard = cards[originalCount - 1];

      const loopWidth =
        lastOriginalCard.offsetLeft +
        lastOriginalCard.offsetWidth +
        18 -
        firstCard.offsetLeft;

      tweenRef.current = gsap.to(track, {
        x: -loopWidth,
        duration: 30,
        ease: "none",
        repeat: -1,
        modifiers: {
          x: gsap.utils.unitize((value) => {
            return parseFloat(value) % loopWidth;
          }),
        },
      });

      if (isHovered.current) {
        tweenRef.current.pause();
      }
    }, sectionRef);

    return () => {
      tweenRef.current?.kill();
      tweenRef.current = null;
      ctx.revert();
    };
  }, []);

  const handleCardEnter = () => {
    isHovered.current = true;
    tweenRef.current?.pause();
  };

  const handleCardLeave = () => {
    isHovered.current = false;
    tweenRef.current?.resume();
  };

  const sliderProjects = [...projects, ...projects];

  return (

<>


 <section className="relative overflow-hidden bg-[#0c0b0d] px-6 py-16 text-[#f5f0eb] md:px-12 lg:px-14 lg:py-10">

        {/* Background Glow */}
        <div className="pointer-events-none absolute left-1/3 top-0 h-[400px] w-[400px] rounded-full bg-red-950/20 blur-[150px]" />

        <div className="relative z-10 mx-auto max-w-[1600px]">

          {/* Top Label */}
          <div className="flex items-center gap-4">

            <span className="text-[11px] font-semibold tracking-[2px] text-[#f47754]">
              (03)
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


    <section
      ref={sectionRef}
      className="overflow-hidden bg-[#09080a] py-12 text-white md:py-16"
      >
    

      {/* Project Slider */}
      <div className="overflow-hidden">
        <div
          ref={trackRef}
          className="flex w-max gap-[18px] px-5 sm:px-8 lg:px-14"
          >
          {sliderProjects.map((project, index) => (
              <a
              key={`${project.name}-${index}`}
              href={project.link}
              onMouseEnter={handleCardEnter}
              onMouseLeave={handleCardLeave}
              aria-label={`View ${project.name} project`}
              className="project-card block w-[245px] flex-none cursor-pointer sm:w-[286px]"
              >
              {/* Project Image */}
              <div className="group relative h-[330px] w-full overflow-hidden rounded-[20px] border border-white/10 bg-[#1b1010] sm:h-[360px]">
                <img
                  src={project.image}
                  alt={project.name}
                  draggable="false"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                  />

                {/* Orange / Red Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-orange-500/50 via-red-600/35 to-[#8b001c]/80 mix-blend-multiply transition-opacity duration-700 group-hover:opacity-0" />

                {/* Additional Color Tint */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#ff623c]/30 via-transparent to-[#a00028]/40 transition-opacity duration-700 group-hover:opacity-0" />

                {/* Bottom Shadow */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                {/* Hover Arrow */}
                <div className="absolute right-5 top-5 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full border border-white/30 bg-black/20 text-white opacity-0 backdrop-blur-md transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  ↗
                </div>
              </div>

              {/* Project Details */}
              <div className="mt-3 flex items-center justify-between gap-3">
                <h3 className="text-[17px] font-semibold tracking-tight text-white">
                  {project.name}
                </h3>

                <p className="whitespace-nowrap text-[11px] text-white/50">
                  {project.category}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
          </>
  );
};

export default MoreProjects;
