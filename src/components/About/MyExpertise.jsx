import {FaWordpress } from "react-icons/fa";
import {HiOutlineCodeBracket, HiOutlinePaintBrush, HiOutlineRocketLaunch } from "react-icons/hi2";




const services = [
  {
    number: "01",
    title: "WordPress Development",
    description:
      "Building custom WordPress websites with flexible layouts, Elementor, ACF, and WooCommerce.",
    icon: <FaWordpress size={25} />,
  },
  {
    number: "02",
    title: "Frontend Development",
    description:
      "Creating responsive, interactive, and user-friendly interfaces using modern frontend technologies.",
    icon: <HiOutlineCodeBracket size={27} />,
  },
  {
    number: "03",
    title: "Website Design & Customization",
    description:
      "Transforming design concepts into attractive and functional website experiences.",
    icon: <HiOutlinePaintBrush size={27} />,
  },
  {
    number: "04",
    title: "Performance & Optimization",
    description:
      "Improving website speed, responsiveness, usability, and overall website performance.",
    icon: <HiOutlineRocketLaunch size={27} />,
  },
];


const MyExpertise = () => {
  return (
    <div>
        {/* SERVICES */}
        <section
          id="my-services"
          className="border-t border-white/10 py-20"
        >
          <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

            <div>
              <span className="text-[10px] uppercase tracking-[2px] text-[#e9a995]">
                (02) What I Do
              </span>

              <h2 className="mt-5 font-bricolage text-4xl font-semibold sm:text-5xl">
                My Expertise<span className="text-[#ff6849]">.</span>
              </h2>
            </div>

            <p className="max-w-[350px] text-sm leading-7 text-white/40">
              I focus on creating useful, beautiful, and
              performance-focused digital experiences.
            </p>

          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

            {services.map((service) => (
              <div
                key={service.number}
                className="group rounded-3xl border border-white/10 bg-[#101012] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#ff6849]/50 sm:p-9"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs text-white/30">
                    / {service.number}
                  </span>

                  <span className="text-[#ff6849] transition-transform duration-300 group-hover:scale-110">
                    {service.icon}
                  </span>
                </div>

                <h3 className="mt-12 font-bricolage text-2xl font-semibold">
                  {service.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-white/45">
                  {service.description}
                </p>
              </div>
            ))}

          </div>
        </section>
    </div>
  )
}

export default MyExpertise;