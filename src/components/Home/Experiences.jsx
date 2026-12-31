
import { useState } from "react";
import { HiPlus } from "react-icons/hi2";

const experiences = [
  {
    id: 1,
    role: "WordPress Developer",
    company: "Rebrand Gurus",
    location: "Noida, UP",
    duration: "Oct 2025 — Present",
    category: "WordPress",
    current: true,
    responsibilities: [
      "Worked on multiple WordPress projects, delivering responsive and user-friendly websites.",
      "Designed and improved UI to enhance user experience.",
      "Converted HTML/CSS templates into dynamic WordPress themes.",
      "Used Advanced Custom Fields (ACF) to create dynamic and flexible content sections.",
      "Built and customized pages using Elementor.",
      "Developed and managed eCommerce websites using WooCommerce.",
      "Customized themes and implemented features based on project requirements."
    ]
  },
  {
    id: 2,
    role: "Junior ReactJS Developer",
    company: "Clivertech Software Solutions",
    location: "",
    duration: "Feb 2025 — Sep 2025",
    category: "React.js",
    current: false,
    responsibilities: [
      "Developed a fully functional cloud kitchen website featuring dynamic menu listings, customer ordering, and real-time order updates.",
      "Designed and implemented an Admin Dashboard using React.js to manage orders, track inventory, and monitor kitchen activity.",
      "Integrated frontend with backend APIs and MongoDB for smooth data flow and state management.",
      "Implemented responsive UI using Tailwind CSS for mobile and desktop compatibility.",
      "Worked closely with UI/UX designers to create a seamless user experience leading to a 25% increase in customer satisfaction."
    ]
  },
  {
    id: 3,
    role: "Freelance Web Developer",
    company: "Independent Projects",
    location: "Freelance",
    duration: "Independent Projects",
    category: "Freelance",
    current: false,
    responsibilities: [
      "Worked on independent website development projects.",
      "Designed and developed responsive website layouts using HTML, CSS and JavaScript.",
      "Built and customized WordPress websites using Elementor.",
      "Converted HTML templates into WordPress websites.",
      "Worked on website customization, responsive design and UI improvements.",
      "Used React.js and Tailwind CSS for frontend development projects.",
      
    ]
  }
];

const education = [
  {
    id: 1,
    title: "Bachelor of Technology in Computer Science and Engineering",
    institution: "DRIEMS University, Odisha",
    duration: "2021 — 2025",
    status: "Completed",
    description:
      "Completed my undergraduate degree in Computer Science and Engineering, developing a foundation in programming, software development, databases, and computer science concepts."
  },
  {
    id: 2,
    title: "Intermediate (12th) – Science",
    institution: "R.B.S. College, Andaur, Samastipur, Bihar",
    duration: "2018 — 2020",
    status: "Completed",
    description:
      "Board: Bihar School Examination Board (BSEB). Total Marks: 378/500. Result: First Division."
  },
  {
    id: 3,
    title: "Matriculation (10th)",
    institution: "B.R.B. High School, Andaur, Samastipur, Bihar",
    duration: "2018",
    status: "Completed",
    description:
      "Board: Bihar School Examination Board (BSEB). Total Marks: 264/500. Result: Second Division."
  }
];

const certifications = [
  {
    id: 1,
    title: "Web Development",
    organization: "Infosys",
    date: "Nov 2022",
    category: "Development",
    description:
      "Completed Web Development certification from Infosys."
  },
  {
    id: 2,
    title: "Web Designing + ReactJs",
    organization: "Ducat",
    date: "May 2023",
    category: "Development",
    description:
      "Completed training in Web Designing and ReactJS from Ducat."
  },
  {
    id: 3,
    title: "UI/UX Designer",
    organization: "Encryptyx",
    date: "Dec 2023",
    category: "Design",
    description:
      "Completed UI/UX Design certification from Encryptyx."
  }
];

const tabs = [
  { id: "experience", label: "Experience", count: experiences.length },
  { id: "education", label: "Education", count: education.length },
  { id: "certifications", label: "Certifications", count: certifications.length }
];

const Experience = () => {
  const [activeTab, setActiveTab] = useState("experience");
  const [expanded, setExpanded] = useState(1);

  const toggleExpand = (id) => {
    setExpanded(expanded === id ? null : id);
  };

  const items =
    activeTab === "experience"
      ? experiences.map((item) => ({
          id: item.id,
          category: item.category,
          title: item.role,
          subtitle: `${item.company}${item.location ? ` · ${item.location}` : ""}`,
          date: item.duration,
          status: item.current ? "Current" : "",
          description: item.responsibilities,
          type: "experience"
        }))
      : activeTab === "education"
      ? education.map((item) => ({
          id: item.id,
          category: "Education",
          title: item.title,
          subtitle: item.institution,
          date: item.duration,
          status: item.status,
          description: item.description,
          type: "education"
        }))
      : certifications.map((item) => ({
          id: item.id,
          category: item.category,
          title: item.title,
          subtitle: item.organization,
          date: item.date,
          status: "",
          description: item.description,
          type: "certification"
        }));

  return (
    <section
      id="experience"
      className="relative w-full overflow-hidden bg-[#09090b] px-5 py-10 text-white sm:px-8 md:px-12 md:py-24 lg:px-16"
    >
      <div className="mx-auto max-w-[1450px]">

        {/* Top Label */}
        <div className="flex items-center gap-4">
          <span className="whitespace-nowrap text-[10px] uppercase tracking-[2px] text-[#e9a995]">
            (05) Professional Journey
          </span>

          <div className="h-px flex-1 bg-white/15" />

          <span className="hidden text-[10px] uppercase tracking-[2px] text-white/40 sm:block">
            Experience, Education & Achievements
          </span>
        </div>

        {/* Main Heading */}
        <div className="mt-12 grid grid-cols-1 items-end gap-8 md:grid-cols-2">
          <h2 className="max-w-[650px] font-bricolage text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            My professional{" "}
            <span className="font-playfair font-normal italic text-[#e9a995]">
              journey.
            </span>
          </h2>

          <p className="max-w-[350px] text-[14px] leading-6 text-white/50 md:ml-auto">
            A journey of learning, developing, and growing
            through professional experience, academic
            achievements, and continuous learning.
          </p>
        </div>

        {/* Tabs */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-5 border-b border-white/15 pb-5">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setExpanded(null);
                }}
                className={`flex items-center gap-2 rounded-full border px-5 py-2.5 text-[14px] font-medium transition-all duration-300 ${
                  activeTab === tab.id
                    ? "border-white bg-white text-black"
                    : "border-white/15 text-white/55 hover:border-white/50 hover:text-white"
                }`}
              >
                {tab.label}

                <span className={`text-[10px] ${
                  activeTab === tab.id
                    ? "text-black/50"
                    : "text-white/40"
                }`}>
                  {tab.count}
                </span>
              </button>
            ))}
          </div>

          <span className="text-[10px] uppercase tracking-[1px] text-white/40">
            {items.length} {activeTab}
          </span>
        </div>

        {/* Tab Content */}
        <div className="border-b border-white/15">
          {items.map((item) => (
            <div
              key={`${activeTab}-${item.id}`}
              className="border-b border-white/15 last:border-b-0"
            >

              {/* Content Row */}
              <button
                onClick={() => toggleExpand(item.id)}
                aria-expanded={expanded === item.id}
                className="grid w-full grid-cols-1 items-center gap-4 py-7 text-left md:grid-cols-[120px_1fr_auto_32px] lg:gap-8"
              >
                {/* Category */}
                <span className="text-[11px] font-semibold uppercase tracking-[2px] text-[#e98669]">
                  {item.category}
                </span>

                {/* Title & Subtitle */}
                <div>
                  <h3 className="font-bricolage text-xl font-semibold leading-snug tracking-tight transition-colors hover:text-[#e9a995] sm:text-2xl">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-[14px] text-white/45">
                    {item.subtitle}
                  </p>
                </div>

                {/* Date & Status */}
                <div className="flex flex-wrap items-center gap-3 md:justify-end">
                  {item.status && (
                    <span className={`rounded-full border px-3 py-1 text-[10px] ${
                      item.status === "Current" ||
                      item.status === "Pursuing"
                        ? "border-emerald-500/40 text-emerald-400"
                        : "border-white/15 text-white/60"
                    }`}>
                      {item.status}
                    </span>
                  )}

                  {item.date && (
                    <span className="text-[14px] text-white/60">
                      {item.date}
                    </span>
                  )}
                </div>

                {/* Plus Button */}
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full border border-white/20 transition-all duration-300 ${
                    expanded === item.id
                      ? "rotate-45 border-[#e9a995] bg-gradient-to-br from-orange-500 to-red-600"
                      : "hover:border-[#e9a995]"
                  }`}
                >
                  <HiPlus size={17} />
                </span>
              </button>

              {/* Expandable Description */}
              <div
                className={`grid transition-all duration-500 ease-in-out ${
                  expanded === item.id
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="pb-8 pl-0 md:pl-[152px]">

                    <div className="mb-5 flex items-center gap-3">
                      <span className="h-px w-8 bg-[#e9a995]" />

                      <span className="text-[10px] uppercase tracking-[2px] text-white/40">
                        {item.type === "experience"
                          ? "Key Responsibilities"
                          : item.type === "education"
                          ? "Academic Details"
                          : "Certification Details"}
                      </span>
                    </div>

                    {Array.isArray(item.description) ? (
                      <ul className="max-w-[850px] space-y-3">
                        {item.description.map((point, index) => (
                          <li
                            key={index}
                            className="flex gap-3 text-[16px] leading-6 text-white/55"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e9a995]" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="max-w-[650px] text-sm leading-7 text-white/50">
                        {item.description}
                      </p>
                    )}

                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experience;
