
import { IoMail } from "react-icons/io5";
import emailjs from "@emailjs/browser";

import {HiOutlineArrowUpRight,HiOutlineMapPin,HiOutlineArrowUp,} from "react-icons/hi2";


import { FaGithub,FaLinkedinIn,FaInstagram,FaWhatsapp,} from "react-icons/fa";

// EmailJS Credentials
const EMAILJS_SERVICE_ID = "service_43uuj1n";
const EMAILJS_TEMPLATE_ID = "template_awu6hrv";
const EMAILJS_PUBLIC_KEY = "o5V3a374U_QxWBTX-";

import { useState } from "react";


const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSending, setIsSending] = useState(false);

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (status.message) {
      setStatus({
        type: "",
        message: "",
      });
    }
  };

  // Send Email
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSending) return;

    setIsSending(true);

    setStatus({
      type: "",
      message: "",
    });

    try {
      const templateParams = {
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
      };

      const response = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        {
          publicKey: EMAILJS_PUBLIC_KEY,
        }
      );

      console.log("Email sent successfully:", response);

      setStatus({
        type: "success",
        message: "Your message has been sent successfully!",
      });

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

    } catch (error) {
      console.error("EmailJS Error:", error);

      setStatus({
        type: "error",
        message:
          error?.text ||
          error?.message ||
          "Unable to send your message. Please try again.",
      });

    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative w-full overflow-hidden bg-[#09090b] px-5 py-24 text-white sm:px-8 md:px-12 lg:px-16"
    >
      <div className="mx-auto max-w-[1450px]">

        {/* Main Heading */}
        <div className="mt-14 max-w-[1000px]">

          <h2 className="font-bricolage text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-8xl">
            Let's make
            <br />

            something{" "}
            <span className="font-playfair font-normal italic text-[#e9a995]">
              amazing.
            </span>

            <span className="text-[#ff6849]"> ✦</span>
          </h2>

          <p className="mt-7 max-w-[480px] text-sm leading-7 text-white/50">
            Have a project in mind or looking for a developer
            to bring your ideas to life? I'd love to hear from you.
            Let's build something meaningful together.
          </p>

        </div>

        {/* Contact Grid */}
        <div className="mt-20 grid grid-cols-1 gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">

          {/* LEFT SIDE */}
          <div>

            <span className="text-[10px] uppercase tracking-[2px] text-[#e9a995]">
              Get In Touch
            </span>

            <h3 className="mt-5 max-w-[400px] font-bricolage text-3xl font-semibold leading-tight sm:text-4xl">
              Let's talk about your next project.
            </h3>

            <p className="mt-5 max-w-[380px] text-sm leading-7 text-white/45">
              I'm available for web development projects,
              WordPress development, website customization,
              and creative digital experiences.
            </p>

            {/* Contact Details */}
            <div className="mt-12 space-y-7">

              {/* Email */}
              <a
                href="mailto:amanrebranddev@gmail.com"
                className="group flex items-center gap-4"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#ff6849] text-[#ff6849] transition-all duration-300 group-hover:bg-[#ff6849] group-hover:text-white">
                  <IoMail size={21} />
                </span>

                <div>
                  <p className="text-[10px] uppercase tracking-[1px] text-white/40">
                    Email Me
                  </p>

                  <p className="mt-1 text-sm text-white/80 transition group-hover:text-[#ff6849]">
                    amanrebranddev@gmail.com
                  </p>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#ff6849] text-[#ff6849]">
                  <HiOutlineMapPin size={21} />
                </span>

                <div>
                  <p className="text-[10px] uppercase tracking-[1px] text-white/40">
                    Location
                  </p>

                  <p className="mt-1 text-sm text-white/80">
                    Noida, Uttar Pradesh, India
                  </p>
                </div>
              </div>

            </div>

            {/* Social Media */}
            <div className="mt-14">

              <p className="mb-5 text-[10px] uppercase tracking-[2px] text-white/40">
                Find Me Online
              </p>

              <div className="flex flex-wrap gap-3">

                <a
                  href="https://github.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#ff6849] text-[#ff6849] transition-all duration-300 hover:bg-[#ff6849] hover:text-white"
                >
                  <FaGithub size={18} />
                </a>

                <a
                  href="https://linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#ff6849] text-[#ff6849] transition-all duration-300 hover:bg-[#ff6849] hover:text-white"
                >
                  <FaLinkedinIn size={18} />
                </a>

                <a
                  href="https://instagram.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#ff6849] text-[#ff6849] transition-all duration-300 hover:bg-[#ff6849] hover:text-white"
                >
                  <FaInstagram size={18} />
                </a>

                <a
                  href="https://whatsapp.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#ff6849] text-[#ff6849] transition-all duration-300 hover:bg-[#ff6849] hover:text-white"
                >
                  <FaWhatsapp size={18} />
                </a>

              </div>
            </div>

          </div>

          {/* RIGHT SIDE - CONTACT FORM */}
          <div className="rounded-3xl border border-white/10 bg-[#101012] p-6 sm:p-9">

            <div className="mb-8">
              <h3 className="font-bricolage text-2xl font-semibold">
                Send me a message
              </h3>

              <p className="mt-2 text-sm text-white/40">
                Fill out the form and let's start a conversation.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Name & Email */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

                <div>
                  <label className="mb-3 block text-xs text-white/60">
                    Your Name *
                  </label>

                  <input
                    type="text"
                    name="name"
                    required
                    minLength={2}
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-4 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#ff6849]"
                  />
                </div>

                <div>
                  <label className="mb-3 block text-xs text-white/60">
                    Your Email *
                  </label>

                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-4 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#ff6849]"
                  />
                </div>

              </div>

              {/* Subject */}
              <div>
                <label className="mb-3 block text-xs text-white/60">
                  Subject *
                </label>

                <input
                  type="text"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is this about?"
                  className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-4 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#ff6849]"
                />
              </div>

              {/* Message */}
              <div>
                <label className="mb-3 block text-xs text-white/60">
                  Your Message *
                </label>

                <textarea
                  name="message"
                  required
                  minLength={10}
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#09090b] px-4 py-4 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#ff6849]"
                />
              </div>

              {/* Success / Error Message */}
              {status.message && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`text-sm ${
                    status.type === "success"
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                >
                  {status.message}
                </p>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSending}
                className="group flex w-full items-center justify-between rounded-full bg-gradient-to-r from-orange-500 to-[#ff6849] px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSending ? "Sending..." : "Send Message"}

                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#ff6849] transition-transform duration-300 group-hover:rotate-45">
                  <HiOutlineArrowUpRight size={20} />
                </span>
              </button>

            </form>
          </div>

        </div>

        

      </div>
    </section>
  );
};

export default Contact;
