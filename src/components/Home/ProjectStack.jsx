
import { Link } from "react-router-dom";

const projects = [
  {
    number: "01",
    name: "Therapy",
    title: "A space to feel",
    highlight: "better.",
    link: "https://northshoreprofessionaltherapy.com/",
    image:
      "https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&w=1800&q=80",
    tags: ["Therapy", "Wellness", "Healthcare"],
    year: "2026",
    stats: [
      ["214%", "More enquiries"],
      ["4.8★", "Client rating"],
    ],
  },
  {
    number: "02",
    name: "Education",
    title: "Learning without",
    highlight: "limits.",
    link: "https://ineducationonline.org/",
    image:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1800&q=80",
    tags: ["Education", "E-learning", "Website"],
    year: "2025",
    stats: [
      ["3×", "More engagement"],
      ["62%", "More admissions"],
    ],
  },
  {
    number: "03",
    name: "AMS Gun",
    title: "Precision built",
    highlight: "for performance.",
    link: "https://dalanfirearms.net/",
    image:
      "https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&w=1800&q=80",
    tags: ["Firearms", "Manufacturing", "Branding"],
    year: "2025",
    stats: [
      ["92%", "Customer satisfaction"],
      ["4", "Product categories"],
    ],
  },
  {
    number: "04",
    name: "Oil & Refinery",
    title: "Powering progress,",
    highlight: "fueling tomorrow.",
    link: "https://inet.global/",
    image:
      "https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&w=1800&q=80",
    tags: ["Oil & Gas", "Industrial", "Engineering"],
    year: "2024",
    stats: [
      ["1M+", "Production capacity"],
      ["38%", "Improved efficiency"],
    ],
  },
];

const ProjectStack = () => {
  return (
    <div className="bg-[#0c0c0e] text-white">

      <section className="px-5 py-10 md:px-12 lg:px-15">

        <div className="relative">

          {projects.map((project, index) => (
            <Link
              to={project.link}
              key={project.number} 
              target="_blank"
              aria-label={`View ${project.name} project`}
              className="group sticky top-10 mb-10 block h-[480px] cursor-pointer sm:h-[500px] md:h-[550px]"
              style={{ zIndex: index + 1 }}
            >

              {/* Project Card */}
              <div className="relative h-full w-full overflow-hidden rounded-2xl border border-white/15 bg-[#1b1010] shadow-2xl md:rounded-[28px]">

                {/* Background Image */}
                <img
                  src={project.image}
                  alt={project.name}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                />

                {/* Color Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-orange-600/50 via-red-600/30 to-black/50 opacity-100 transition-opacity duration-700 ease-in-out group-hover:opacity-0" />

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/80 opacity-100 transition-opacity duration-700 ease-in-out group-hover:opacity-0" />

                {/* Top Content */}
                <div className="absolute left-5 right-5 top-5 flex items-start justify-between gap-3 md:left-8 md:right-8 md:top-8">

                  {/* Number */}
                  <span className="shrink-0 text-sm font-bold drop-shadow-lg md:text-base">
                    {project.number}
                    <span className="text-white/60"> / 04</span>
                  </span>

                  {/* Tags */}
                  <div className="flex flex-wrap justify-end gap-2">

                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/15 bg-black/40 px-3 py-2 text-[10px] font-semibold backdrop-blur-xl transition-colors duration-300 md:text-xs"
                      >
                        {tag}
                      </span>
                    ))}

                    <span className="rounded-full bg-orange-500 px-3 py-2 text-[10px] font-bold text-black md:text-xs">
                      {project.year}
                    </span>

                  </div>
                </div>

                {/* Bottom Content */}
                <div className="absolute bottom-6 left-5 right-5 flex flex-col items-start justify-between gap-6 md:bottom-10 md:left-8 md:right-8 lg:flex-row lg:items-end">

                  {/* Project Title */}
                  <div className="max-w-3xl">

                    <p className="mb-4 text-xs font-semibold uppercase tracking-[2px] text-orange-200 drop-shadow-lg">
                      — {project.name}
                    </p>

                    <h3 className="text-4xl font-bold leading-[1.1] tracking-tight drop-shadow-lg sm:text-5xl md:text-6xl">
                      {project.title}

                      <span className="mt-1 block font-serif font-normal italic text-orange-300">
                        {project.highlight}
                      </span>
                    </h3>

                  </div>

                  {/* Project Stats */}
                  <div className="flex w-full gap-2 lg:w-auto">

                    {project.stats.map(([number, label]) => (
                      <div
                        key={label}
                        className="min-w-0 flex-1 rounded-2xl border border-white/20 bg-black/40 p-3 backdrop-blur-xl md:min-w-[125px] md:p-4"
                      >

                        <strong className="block text-2xl font-bold md:text-3xl">
                          {number}
                        </strong>

                        <span className="mt-2 block text-[10px] text-white/70 md:text-xs">
                          {label}
                        </span>

                      </div>
                    ))}

                  </div>

                </div>

                {/* Animated Arrow */}
                <div className="absolute bottom-6 right-6 z-20 flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-white/10 text-xl backdrop-blur-md transition-all duration-300 group-hover:rotate-45 group-hover:border-orange-500 group-hover:bg-orange-500 md:bottom-10 md:right-8">
                  ↗
                </div>

              </div>

            </Link>
          ))}

        </div>

      </section>

    </div>
  );
};

export default ProjectStack;
