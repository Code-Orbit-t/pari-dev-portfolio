import { motion } from "framer-motion"

import SectionHeading from "@/components/shared/SectionHeading"

import SocialLinks from "@/components/shared/SocialLinks"

import { fadeUp } from "@/utils/animations"

const ContactSection = () => {
  return (
    <section
  id="contact"
  className="
    min-h-screen
    px-6
    py-20
    md:py-24
    pb-40
    ml-0
    md:ml-24
  "
>
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="
          max-w-6xl
          mx-auto
        "
      >
        <SectionHeading
          subtitle="Contact"
          title="Let's Work Together"
        />

        <div
          className="
  grid
  grid-cols-1
  lg:grid-cols-2
  gap-8
"
        >
          {/* LEFT */}
          <div
            className="
  glass-card
  rounded-3xl
  p-8
  border
  border-cyan-400/10
  hover:border-cyan-400/30
  transition-all
  duration-300
"
          >
            <h3
              className="
  text-2xl
  md:text-3xl
  font-bold
  mb-4
"
            >
              Get In Touch
            </h3>

            <p
              className="
                text-slate-300
                leading-relaxed
                mb-8
              "
            >
              Open for internships, freelance
              projects and frontend developer roles.
            </p>

            <SocialLinks />

            <button
              className="
  mt-8
  w-full
  sm:w-auto
  px-6
  py-3
  rounded-xl
  bg-cyan-400
  text-black
  font-semibold
  hover:scale-105
  hover:shadow-[0_0_25px_rgba(34,211,238,0.3)]
  transition-all
"
            >
              Download Resume
            </button>
          </div>

          {/* RIGHT */}
          <form
            className="
  glass-card
  rounded-3xl
  p-8
  flex
  flex-col
  gap-5
  border
  border-cyan-400/10
  hover:border-cyan-400/30
  transition-all
  duration-300
"
          >
            <input
              type="text"
              placeholder="Your Name"
              className="
  bg-slate-900/50
  border
  border-cyan-400/10
  rounded-xl
  px-5
  py-4
  outline-none
  text-white
  focus:border-cyan-400
  transition-all
"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="
                bg-slate-900/50
                border
                border-cyan-400/10
                rounded-xl
                px-5
                py-4
                outline-none
              "
            />

            <textarea
              rows={5}
              placeholder="Your Message"
              className="
  bg-slate-900/50
  border
  border-cyan-400/10
  rounded-xl
  px-5
  py-4
  outline-none
  resize-none
  text-white
  focus:border-cyan-400
  transition-all
"
            />

            <button
              className="
  px-6
  py-4
  rounded-xl
  bg-cyan-400
  text-black
  font-semibold
  hover:scale-[1.02]
  hover:shadow-[0_0_25px_rgba(34,211,238,0.3)]
  transition-all
"
            >
              Send Message
            </button>
          </form>
        </div>
      </motion.div>
    </section>
  )
}

export default ContactSection