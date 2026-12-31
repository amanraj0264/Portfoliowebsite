
import {
  FaCode,
  FaLaptopCode,
  FaLayerGroup,
  FaCube,
  FaWordpress,
  FaServer,
  FaTools,
  FaPenNib,
  FaChartBar,
} from "react-icons/fa";

const skillGroups = [
  {
    title: "Programming Languages",
    icon: FaCode,
    skills: ["JavaScript", "Python"],
  },
  {
    title: "Web Development Technologies",
    icon: FaLaptopCode,
    skills: ["HTML5", "CSS3", "React.js", "WordPress"],
  },
  {
    title: "CMS & Platforms",
    icon: FaLayerGroup,
    skills: ["WordPress", "Shopify", "Wix", "Squarespace", "WooCommerce"],
  },
  {
    title: "Frameworks & Libraries",
    icon: FaCube,
    skills: ["React.js", "Bootstrap", "Tailwind CSS"],
  },
  {
    title: "WordPress Development",
    icon: FaWordpress,
    skills: ["Elementor", "Elementor Pro", "ACF", "Theme Development"],
  },
  {
    title: "Hosting & Website Management",
    icon: FaServer,
    skills: [
      "cPanel",
      "Website Migration",
      "Database Management",
      "SSL Setup",
    ],
  },
  {
    title: "Developer Tools",
    icon: FaTools,
    skills: ["Git", "GitHub", "VS Code"],
  },
  {
    title: "Designing Tools",
    icon: FaPenNib,
    skills: ["Figma", "Canva"],
  },
  {
    title: "SEO & Performance",
    icon: FaChartBar,
    skills: ["Yoast SEO", "Rank Math SEO", "Website Speed Optimization"],
  },
];

const stats = [
  {
    icon: FaCode,
    number: "2+ Years",
    label: "Web Development Experience",
  },
  {
    icon: FaLayerGroup,
    number: "50+",
    label: "Projects Completed",
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="overflow-hidden bg-[#090909] px-5 py-14 text-white sm:px-8 lg:px-11 lg:py-16"
    >
      <div className="mx-auto max-w-[1450px]">

        {/* Top Header */}
        <div className="mb-10 flex items-center gap-3">
          <span className="text-[11px] font-bold tracking-[2px] text-[#e9a58f]">
            04
          </span>

          <span className="text-[10px] font-semibold uppercase tracking-[2px] text-white/65">
            / &nbsp; Skills & Expertise
          </span>

          <div className="h-px w-24 bg-white/20" />

          <span className="ml-auto hidden text-[10px] font-semibold uppercase tracking-[1.5px] text-white/45 sm:block">
            Tools, Technologies & Expertise
          </span>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.95fr_1.5fr] lg:gap-14">

          {/* Left Side */}
          <div className="flex flex-col">

            {/* Heading */}
            <div>
              <h2 className="text-[48px] font-semibold leading-[0.98] tracking-[-2.5px] sm:text-[60px] lg:text-[62px]">
                My Skills &
                <br />
                <span className="font-serif font-normal italic text-[#e9a58f]">
                  Expertise.
                </span>
              </h2>

              <p className="mt-8 max-w-[390px] text-[16px] leading-[1.9] text-white/60 sm:text-[16px]">
                I specialize in WordPress development, front-end
                technologies, CMS platforms, and website management
                to build modern, responsive, and high-performing websites.
              </p>
            </div>

            {/* Statistics */}
            <div className="mt-14 grid max-w-[360px] grid-cols-2">

              {stats.map((stat, index) => {
                const Icon = stat.icon;

                return (
                  <div
                    key={index}
                    className={`min-w-0 ${
                      index === 0
                        ? "border-r border-white/10 pr-5"
                        : "pl-5"
                    }`}
                  >
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#e9a58f]/15 text-[#e9a58f]">
                      <Icon size={23} />
                    </div>

                    <h3 className="text-[18px] font-semibold sm:text-[19px]">
                      {stat.number}
                    </h3>

                    <p className="mt-1 max-w-[120px] text-[11px] leading-[1.6] text-white/50 sm:text-[14px]">
                      {stat.label}
                    </p>
                  </div>
                );
              })}

            </div>
          </div>

          {/* Right Side - Skills List */}
          <div className="min-w-0">

            {skillGroups.map((group, index) => {
              const Icon = group.icon;

              return (
                <div
                  key={index}
                  className="grid grid-cols-[40px_minmax(0,1fr)] items-center gap-x-4 gap-y-3 border-b border-white/10 py-4 first:pt-0 sm:grid-cols-[40px_146px_minmax(0,1fr)] sm:gap-x-6 lg:gap-x-10"
                >

                  {/* Category Icon */}
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[#e9a58f] text-[#17100e]">
                    <Icon size={20} />
                  </div>

                  {/* Category Title */}
                  <h3 className="min-w-0 text-[11px] leading-[1.5] text-white/90 sm:text-[13px] lg:text-[16px]">
                    {group.title}
                  </h3>

                  {/* Skill Pills */}
                  <div className="col-span-full flex min-w-0 flex-wrap gap-2 pl-14 sm:col-span-1 sm:pl-0">
                    {group.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="inline-flex min-h-[34px] items-center justify-center whitespace-nowrap rounded-full border border-white/15 px-3 py-1.5 text-[10px] font-medium text-white/75 transition-all duration-300 hover:border-[#e9a58f] hover:bg-[#e9a58f]/10 hover:text-[#e9a58f] sm:text-[13px] md:px-3.5 md:text-[13px]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                </div>
              );
            })}

          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
