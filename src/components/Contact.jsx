
import { motion } from "framer-motion";
import {
  Mail,
  Send,
  MessageCircle,
} from "lucide-react";

export default function Contact() {
  const email = "kavishkaranaweera2022@gmail.com";

  return (
    <section
      id="contact"
      className="portfolio-section text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="section-eyebrow">
            GET IN TOUCH
          </p>

          <h2 className="section-title text-4xl md:text-5xl font-bold mt-3">
            Let's <span className="accent-text">Connect</span>
          </h2>

          <div className="accent-rule w-20 h-1 mt-5 rounded-full"></div>

          <p className="text-slate-400 mt-6 max-w-xl leading-7">
            I'm always interested in discussing new projects,
            software engineering opportunities, and collaborations.
            Feel free to reach out!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-7"
          >
            <div>
              <h3 className="text-2xl font-semibold mb-3">
                Let's Talk
              </h3>

              <p className="text-slate-400 leading-7">
                Have a project idea or an opportunity?
                I'd love to hear from you.
              </p>
            </div>

            <motion.a
              href={`mailto:${email}`}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="surface-card flex items-center gap-4 p-5 rounded-2xl"
            >
              <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center">
                <Mail className="text-blue-500" size={24} />
              </div>

              <div>
                <p className="text-slate-400 text-sm">Email Me</p>
                <p className="text-white font-medium break-all">
                  {email}
                </p>
              </div>
            </motion.a>

            <div>
              <h4 className="font-semibold mb-4">
                Find Me Online
              </h4>

              <div className="flex gap-4">
                <a
                  href="https://github.com/Ranaweera2025"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="surface-card w-12 h-12 rounded-xl flex items-center justify-center text-slate-400 hover:text-blue-300 transition"
                >
                  <span className="text-sm font-bold">GH</span>
                </a>

                <a
                  href="https://www.linkedin.com/in/kavishka-ranaweera-291846401/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="surface-card w-12 h-12 rounded-xl flex items-center justify-center text-slate-400 hover:text-blue-300 transition"
                >
                  <span className="text-sm font-bold">in</span>
                </a>

                <a
                  href="https://wa.me/94760508206"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp"
                  className="surface-card w-12 h-12 rounded-xl flex items-center justify-center text-slate-400 hover:text-green-400 transition"
                >
                  <MessageCircle size={22} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="surface-card rounded-2xl p-7 md:p-8"
          >
            <h3 className="text-2xl font-semibold mb-6">
              Send Me a Message
            </h3>

            <form
              action={`https://formsubmit.co/${email}`}
              method="POST"
              className="space-y-5"
            >
              <input
                type="hidden"
                name="_subject"
                value="New Portfolio Contact Message"
              />

              <input
                type="hidden"
                name="_captcha"
                value="true"
              />

              <div>
                <label htmlFor="contact-name" className="block text-slate-300 text-sm mb-2">
                  Your Name
                </label>

                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  required
                  placeholder="Enter your name"
                  className="w-full bg-slate-950/60 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 outline-none focus:border-blue-400 transition"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-slate-300 text-sm mb-2">
                  Your Email
                </label>

                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  required
                  placeholder="Enter your email"
                  className="w-full bg-slate-950/60 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 outline-none focus:border-blue-400 transition"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-slate-300 text-sm mb-2">
                  Message
                </label>

                <textarea
                  name="message"
                  id="contact-message"
                  rows="5"
                  required
                  placeholder="Write your message..."
                  className="w-full bg-slate-950/60 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 outline-none focus:border-blue-400 transition resize-none"
                />
              </div>

              <button
                type="submit"
                className="primary-button w-full flex items-center justify-center gap-3 text-white font-semibold py-3 rounded-xl"
              >
                Send Message
                <Send size={18} />
              </button>
            </form>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
