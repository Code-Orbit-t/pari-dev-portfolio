import { motion } from "framer-motion"

import {
  Mail,
  Phone,
  MapPin,
} from "lucide-react"

const ContactSection = () => {
  return (
    <section
      id="contact"
      className="
        py-32
        px-6
      "
    >
      <div className="max-w-7xl mx-auto">

        {/* HEADING */}
        <div className="text-center">

          <p
            className="
              text-cyan-400
              uppercase
              tracking-[0.3em]
              text-sm
            "
          >
            Contact
          </p>

          <h2
            className="
              text-5xl
              font-bold
              text-white
              mt-4
            "
          >
            Let’s Build Something Amazing
          </h2>

          <p
            className="
              text-slate-400
              mt-6
              max-w-2xl
              mx-auto
            "
          >
            Have a project idea, internship opportunity or collaboration?
            Let’s connect and create futuristic digital experiences.
          </p>

        </div>

        {/* GRID */}
        <div
          className="
            grid
            lg:grid-cols-2
            gap-12
            mt-20
          "
        >

          {/* LEFT SIDE */}
          <motion.div
            initial={{
              opacity: 0,
              x: -50,
            }}

            whileInView={{
              opacity: 1,
              x: 0,
            }}

            transition={{
              duration: 0.7,
            }}

            viewport={{
              once: true,
            }}

            className="
              space-y-8
            "
          >

            {/* CARD */}
            <div
              className="
                glass-card
                rounded-3xl
                p-6
                border
                border-cyan-400/10
              "
            >
              <div className="flex items-center gap-4">

                <div
                  className="
                    w-14
                    h-14
                    rounded-2xl
                    bg-cyan-400/10
                    flex
                    items-center
                    justify-center
                    text-cyan-300
                  "
                >
                  <Mail />
                </div>

                <div>
                  <p className="text-slate-400">
                    Email
                  </p>

                  <h3 className="text-white text-lg">
                    pari.dev@example.com
                  </h3>
                </div>

              </div>
            </div>

            {/* CARD */}
            <div
              className="
                glass-card
                rounded-3xl
                p-6
                border
                border-cyan-400/10
              "
            >
              <div className="flex items-center gap-4">

                <div
                  className="
                    w-14
                    h-14
                    rounded-2xl
                    bg-cyan-400/10
                    flex
                    items-center
                    justify-center
                    text-cyan-300
                  "
                >
                  <Phone />
                </div>

                <div>
                  <p className="text-slate-400">
                    Phone
                  </p>

                  <h3 className="text-white text-lg">
                    +91 XXXXX XXXXX
                  </h3>
                </div>

              </div>
            </div>

            {/* CARD */}
            <div
              className="
                glass-card
                rounded-3xl
                p-6
                border
                border-cyan-400/10
              "
            >
              <div className="flex items-center gap-4">

                <div
                  className="
                    w-14
                    h-14
                    rounded-2xl
                    bg-cyan-400/10
                    flex
                    items-center
                    justify-center
                    text-cyan-300
                  "
                >
                  <MapPin />
                </div>

                <div>
                  <p className="text-slate-400">
                    Location
                  </p>

                  <h3 className="text-white text-lg">
                    India
                  </h3>
                </div>

              </div>
            </div>

          </motion.div>

          {/* FORM */}
          <motion.form
            initial={{
              opacity: 0,
              x: 50,
            }}

            whileInView={{
              opacity: 1,
              x: 0,
            }}

            transition={{
              duration: 0.7,
            }}

            viewport={{
              once: true,
            }}

            className="
              glass-card
              rounded-3xl
              p-8
              border
              border-cyan-400/10
            "
          >

            {/* NAME */}
            <div className="mb-6">

              <label
                className="
                  block
                  text-slate-300
                  mb-3
                "
              >
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter your name"
                className="
                  w-full
                  bg-slate-900/50
                  border
                  border-cyan-400/10
                  rounded-xl
                  px-5
                  py-4
                  text-white
                  outline-none
                  focus:border-cyan-400
                  transition-all
                "
              />

            </div>

            {/* EMAIL */}
            <div className="mb-6">

              <label
                className="
                  block
                  text-slate-300
                  mb-3
                "
              >
                Email Address
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                className="
                  w-full
                  bg-slate-900/50
                  border
                  border-cyan-400/10
                  rounded-xl
                  px-5
                  py-4
                  text-white
                  outline-none
                  focus:border-cyan-400
                  transition-all
                "
              />

            </div>

            {/* MESSAGE */}
            <div className="mb-8">

              <label
                className="
                  block
                  text-slate-300
                  mb-3
                "
              >
                Message
              </label>

              <textarea
                rows={6}
                placeholder="Tell me about your project..."
                className="
                  w-full
                  bg-slate-900/50
                  border
                  border-cyan-400/10
                  rounded-xl
                  px-5
                  py-4
                  text-white
                  outline-none
                  focus:border-cyan-400
                  transition-all
                  resize-none
                "
              />

            </div>

            {/* BUTTON */}
            <button
              className="
                w-full
                py-4
                rounded-xl
                bg-cyan-400
                text-black
                font-semibold
                hover:scale-[1.02]
                hover:shadow-[0_0_30px_rgba(34,211,238,0.4)]
                transition-all
                duration-300
              "
            >
              Send Message
            </button>

          </motion.form>

        </div>

      </div>
    </section>
  )
}

export default ContactSection