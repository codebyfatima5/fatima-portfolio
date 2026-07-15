import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

import Container from "./Container";
import SectionTitle from "./SectionTitle";

function Contact() {
  const form = useRef();

  const [loading, setLoading] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();

    setLoading(true);

    emailjs
      .sendForm(
        "service_mckuy1g",
        "template_a56o75c",
        form.current,
        "SJdw7VRQy_tVQwyLW"
      )
      .then(() => {
        alert("✅ Message Sent Successfully!");

        form.current.reset();

        setLoading(false);
      })
      .catch((error) => {
        console.log(error);

        alert("❌ Failed to send message.");

        setLoading(false);
      });
  };

  return (
    <section
      id="contact"
      className="py-28 bg-slate-900"
    >
      <Container>

        <SectionTitle
          subtitle="Let's Connect"
          title="Get In Touch"
        />

        <div className="grid lg:grid-cols-2 gap-12">

          {/* LEFT */}

          <div>

            <h2 className="text-3xl font-bold text-white">
              Let's Build Something Amazing 🚀
            </h2>

            <p className="text-gray-400 mt-5 leading-8">
              I'm open to internships, freelance projects,
              collaborations and frontend development opportunities.
            </p>

            <div className="mt-8 space-y-5">

              <div className="flex items-center gap-4 bg-white/5 p-5 rounded-2xl border border-white/10">

                <FaEnvelope className="text-cyan-400 text-xl" />

                <p className="text-gray-300">
                  f88049669@gmail.com
                </p>

              </div>

              <div className="flex items-center gap-4 bg-white/5 p-5 rounded-2xl border border-white/10">

                <FaPhone className="text-cyan-400 text-xl" />

                <p className="text-gray-300">
                  +92 331 6079514
                </p>

              </div>

              <div className="flex items-center gap-4 bg-white/5 p-5 rounded-2xl border border-white/10">

                <FaMapMarkerAlt className="text-cyan-400 text-xl" />

                <p className="text-gray-300">
                  Punjab, Pakistan
                </p>

              </div>

            </div>

            <div className="flex gap-5 mt-8">

              <a
                href="https://github.com/codebyfatima5"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:text-cyan-400 transition"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/fatima-haider-801910373/"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:text-cyan-400 transition"
              >
                <FaLinkedin />
              </a>

            </div>

          </div>

          {/* CONTACT FORM */}

          <form
            ref={form}
            onSubmit={sendEmail}
            className="
              bg-white/5
              border
              border-white/10
              rounded-3xl
              p-8
              space-y-5
            "
          >
                        <input
              type="text"
              name="user_name"
              placeholder="Your Name"
              required
              className="
                w-full
                bg-slate-800
                rounded-xl
                p-4
                text-white
                outline-none
                border border-transparent
                focus:border-cyan-400
                transition
              "
            />

            <input
              type="email"
              name="user_email"
              placeholder="Your Email"
              required
              className="
                w-full
                bg-slate-800
                rounded-xl
                p-4
                text-white
                outline-none
                border border-transparent
                focus:border-cyan-400
                transition
              "
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              required
              className="
                w-full
                bg-slate-800
                rounded-xl
                p-4
                text-white
                outline-none
                border border-transparent
                focus:border-cyan-400
                transition
              "
            />

            <textarea
              rows="6"
              name="message"
              placeholder="Your Message"
              required
              className="
                w-full
                bg-slate-800
                rounded-xl
                p-4
                text-white
                outline-none
                border border-transparent
                focus:border-cyan-400
                transition
                resize-none
              "
            />

            <button
              type="submit"
              disabled={loading}
              className="
                w-full
                py-4
                rounded-xl
                bg-cyan-400
                text-slate-900
                font-bold
                hover:bg-cyan-300
                transition-all
                duration-300
                disabled:opacity-70
                disabled:cursor-not-allowed
              "
            >
              {loading ? "Sending..." : "Send Message"}
            </button>

          </form>

        </div>

      </Container>

    </section>
  );
}

export default Contact;