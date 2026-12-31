
import {
  HiOutlineArrowUpRight,
  HiOutlineCodeBracket,
  HiOutlineComputerDesktop,
  HiOutlinePaintBrush,
  HiOutlineRocketLaunch,
  HiOutlineLightBulb,
} from "react-icons/hi2";

import {
  FaWordpress,
  FaShopify,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaBootstrap,
  FaPhp,
} from "react-icons/fa";
import MyExpertise from "../components/About/MyExpertise";

const skillGroups = [
  {
    title: "CMS & Platforms",
    skills: ["WordPress", "Shopify", "Wix", "Squarespace"],
  },
  {
    title: "Frontend Development",
    skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS"],
  },
  {
    title: "WordPress Development",
    skills: [
      "Elementor",
      "ACF",
      "WooCommerce",
      "Custom Themes",
      "Plugin Customization",
    ],
  },
  {
    title: "Tools & Technologies",
    skills: [
      "Git & GitHub",
      "Figma",
      "GSAP",
      "Swiper.js",
      "PHP",
      "MySQL",
    ],
  },
];



const technologies = [
  { name: "WordPress", icon: <FaWordpress /> },
  { name: "Shopify", icon: <FaShopify /> },
  { name: "React.js", icon: <FaReact /> },
  { name: "HTML5", icon: <FaHtml5 /> },
  { name: "CSS3", icon: <FaCss3Alt /> },
  { name: "JavaScript", icon: <FaJs /> },
  { name: "Bootstrap", icon: <FaBootstrap /> },
  { name: "PHP", icon: <FaPhp /> },
];

const About = () => {
  return (
    <main
      id="top"
      className="min-h-screen overflow-hidden bg-[#09090b] px-5 py-20 text-white sm:px-8 md:px-12 lg:px-16"
    >
      <div className="mx-auto max-w-[1450px]">

        

        {/* HERO SECTION */}
        <section className="grid grid-cols-1 items-center gap-14 py-20 lg:grid-cols-[1.2fr_0.8fr] lg:py-28">

          <div>
            <p className="mb-7 flex items-center gap-3 text-xs uppercase tracking-[2px] text-[#e9a995]">
              <span className="h-2 w-2 rounded-full bg-[#ff6849]" />
              Hello, I'm Aman Kumar
            </p>

            <h1 className="font-bricolage text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl xl:text-8xl">
              Turning ideas
              <br />
              into{" "}
              <span className="font-playfair font-normal italic text-[#e9a995]">
                digital
              </span>
              <br />
              experiences.
            </h1>

            <p className="mt-8 max-w-[590px] text-sm leading-8 text-white/50 sm:text-base">
              I'm a Web Developer focused on building modern,
              responsive, and user-friendly websites. I enjoy
              combining creative design with clean code to create
              digital experiences that look great and work smoothly.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#my-services"
                className="group inline-flex items-center gap-5 rounded-full bg-gradient-to-r from-orange-500 to-[#ff6849] px-6 py-3 text-sm font-semibold text-white transition hover:scale-105"
              >
                Explore What I Do

                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#ff6849] transition group-hover:rotate-45">
                  <HiOutlineArrowUpRight size={19} />
                </span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center rounded-full border border-white/15 px-7 py-3 text-sm text-white/70 transition hover:border-[#ff6849] hover:text-[#ff6849]"
              >
                Let's Talk
              </a>
            </div>
          </div>

          {/* CREATIVE PROFILE CARD */}
          <div className="relative mx-auto w-full max-w-[430px]">

            <div className="absolute -right-5 -top-5 h-40 w-40 rounded-full bg-[#ff6849]/10 blur-[80px]" />

            <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#111113] p-7 sm:p-9">

              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[2px] text-white/40">
                  Developer Profile
                </span>

                <span className="h-2 w-2 rounded-full bg-green-400" />
              </div>

              <div className="my-12 flex h-44 items-center justify-center rounded-2xl border border-white/5 bg-gradient-to-br from-[#29201f] to-[#111113]">
                <div className="font-bricolage text-8xl font-bold text-[#e9a995]">
                  A<span className="text-[#ff6849]">.</span>
                </div>
              </div>

              <h3 className="font-bricolage text-3xl font-semibold">
                Aman Kumar
              </h3>

              <p className="mt-2 text-sm text-[#e9a995]">
                WordPress & Frontend Developer
              </p>

              <div className="mt-8 border-t border-white/10 pt-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-white/40">
                    Based in
                  </span>

                  <span className="text-xs text-white/80">
                    India
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs text-white/40">
                    Focus
                  </span>

                  <span className="text-xs text-white/80">
                    Web Development
                  </span>
                </div>
              </div>

            </div>

            <div className="absolute -bottom-5 -left-5 rounded-2xl border border-white/10 bg-[#19191c] px-5 py-4 shadow-xl">
              <div className="flex items-center gap-3">
                <HiOutlineCodeBracket
                  className="text-[#ff6849]"
                  size={25}
                />

                <div>
                  <p className="text-xs font-semibold">
                    Clean Code
                  </p>

                  <p className="mt-1 text-[10px] text-white/40">
                    Creative Solutions
                  </p>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ABOUT INTRODUCTION */}
        <section className="border-t border-white/10 py-20">

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.65fr_1.35fr]">

            <div>
              <span className="text-[10px] uppercase tracking-[2px] text-[#e9a995]">
                (01) Who I Am
              </span>

              <h2 className="mt-5 font-bricolage text-3xl font-semibold sm:text-4xl">
                More than just
                <br />
                writing code.
              </h2>
            </div>

            <div>
              <p className="text-lg leading-9 text-white/75 sm:text-xl">
                I believe a great website is more than just an
                attractive design. It should be easy to use,
                perform smoothly, and help businesses achieve
                their goals.
              </p>

              <p className="mt-6 text-sm leading-8 text-white/45">
                My professional journey has given me experience
                working with WordPress, Elementor, WooCommerce,
                Shopify, and modern frontend technologies. I enjoy
                developing custom layouts, improving existing
                websites, and turning design ideas into functional
                digital products.
              </p>

              <p className="mt-5 text-sm leading-8 text-white/45">
                I'm always interested in learning new technologies,
                exploring creative solutions, and improving my
                development skills through real-world projects.
              </p>
            </div>

          </div>
        </section>

        <MyExpertise/>

        {/* TECHNOLOGIES */}
        <section className="border-t border-white/10 py-20">

          <div className="mb-12">
            <span className="text-[10px] uppercase tracking-[2px] text-[#e9a995]">
              (03) My Toolkit
            </span>

            <h2 className="mt-5 font-bricolage text-4xl font-semibold sm:text-5xl">
              Technologies I Use<span className="text-[#ff6849]">.</span>
            </h2>

            <p className="mt-5 max-w-[550px] text-sm leading-7 text-white/45">
              A collection of tools and technologies I use to
              design, develop, and improve digital experiences.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">

            {technologies.map((tech) => (
              <div
                key={tech.name}
                className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-[#101012] p-5 transition hover:border-[#ff6849]/50"
              >
                <span className="text-2xl text-[#e9a995] transition group-hover:text-[#ff6849]">
                  {tech.icon}
                </span>

                <span className="text-xs text-white/70 sm:text-sm">
                  {tech.name}
                </span>
              </div>
            ))}

          </div>

          {/* Skill Categories */}
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">

            {skillGroups.map((group) => (
              <div
                key={group.title}
                className="rounded-2xl border border-white/10 p-6"
              >
                <h3 className="mb-5 text-sm font-semibold text-[#e9a995]">
                  {group.title}
                </h3>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs text-white/55 transition hover:border-[#ff6849]/50 hover:text-white"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}

          </div>
        </section>

        {/* WORKING APPROACH */}
        <section className="border-t border-white/10 py-20">

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">

            <div>
              <span className="text-[10px] uppercase tracking-[2px] text-[#e9a995]">
                (04) My Approach
              </span>

              <h2 className="mt-5 font-bricolage text-4xl font-semibold leading-tight sm:text-5xl">
                Good work starts
                <br />
                with the{" "}
                <span className="font-playfair font-normal italic text-[#e9a995]">
                  right mindset.
                </span>
              </h2>

              <p className="mt-6 max-w-[480px] text-sm leading-8 text-white/45">
                Every project is an opportunity to learn,
                experiment, and create something better.
                I focus on understanding requirements,
                paying attention to details, and delivering
                reliable solutions.
              </p>
            </div>

            <div className="space-y-4">

              <div className="flex gap-5 rounded-2xl border border-white/10 bg-[#101012] p-6">
                <HiOutlineLightBulb
                  size={27}
                  className="shrink-0 text-[#ff6849]"
                />

                <div>
                  <h3 className="font-semibold">
                    Creative Thinking
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-white/40">
                    Exploring ideas and finding practical solutions
                    for every project.
                  </p>
                </div>
              </div>

              <div className="flex gap-5 rounded-2xl border border-white/10 bg-[#101012] p-6">
                <HiOutlineComputerDesktop
                  size={27}
                  className="shrink-0 text-[#ff6849]"
                />

                <div>
                  <h3 className="font-semibold">
                    User-Focused Development
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-white/40">
                    Building responsive and accessible experiences
                    across different devices.
                  </p>
                </div>
              </div>

              <div className="flex gap-5 rounded-2xl border border-white/10 bg-[#101012] p-6">
                <HiOutlineRocketLaunch
                  size={27}
                  className="shrink-0 text-[#ff6849]"
                />

                <div>
                  <h3 className="font-semibold">
                    Continuous Learning
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-white/40">
                    Staying curious and continuously improving
                    my development skills.
                  </p>
                </div>
              </div>

            </div>

          </div>
        </section>

        

      </div>
    </main>
  );
};

export default About;
