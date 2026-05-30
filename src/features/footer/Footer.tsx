import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa"

import {
  MdEmail,
} from "react-icons/md"

const Footer = () => {
  return (
    <footer
      className="
        px-4
        sm:px-6
        py-10
      "
    >

      <div
        className="
          max-w-6xl
          mx-auto
        "
      >

        <div
          className="
            glass-card
            rounded-[30px]
            p-8
          "
        >

          {/* TOP */}
          <div
            className="
              flex
              flex-col
              md:flex-row

              items-start
              md:items-center

              justify-between

              gap-8
            "
          >

            {/* LEFT */}
            <div>

              <h2
                className="
                  text-3xl
                  font-bold
                  glow-text
                "
              >
                pari.dev
              </h2>

              <p
                className="
                  text-slate-300
                  mt-4
                  max-w-md
                  leading-relaxed
                "
              >
                Building futuristic and production-grade
                web experiences with React, TypeScript
                and modern frontend technologies.
              </p>

            </div>

            {/* RIGHT */}
            <div
              className="
                flex
                items-center
                gap-4
              "
            >

              <a
                href="#"
                className="
                  w-12
                  h-12

                  rounded-2xl

                  border
                  border-cyan-400/20

                  flex
                  items-center
                  justify-center

                  hover:bg-cyan-400/10
                  hover:text-cyan-300

                  transition-all
                "
              >
                <FaGithub />
              </a>

              <a
                href="#"
                className="
                  w-12
                  h-12

                  rounded-2xl

                  border
                  border-cyan-400/20

                  flex
                  items-center
                  justify-center

                  hover:bg-cyan-400/10
                  hover:text-cyan-300

                  transition-all
                "
              >
                <FaLinkedin />
              </a>

              <a
                href="#"
                className="
                  w-12
                  h-12

                  rounded-2xl

                  border
                  border-cyan-400/20

                  flex
                  items-center
                  justify-center

                  hover:bg-cyan-400/10
                  hover:text-cyan-300

                  transition-all
                "
              >
                <MdEmail />
              </a>

            </div>

          </div>

          {/* BOTTOM */}
          <div
            className="
              mt-10
              pt-6

              border-t
              border-cyan-400/10

              flex
              flex-col
              md:flex-row

              items-start
              md:items-center

              justify-between

              gap-4
            "
          >

            <p className="text-slate-400">
              © 2026 pari.dev — All rights reserved.
            </p>

            <p className="text-slate-500">
              Designed & Developed with React + Tailwind CSS
            </p>

          </div>

        </div>

      </div>

    </footer>
  )
}

export default Footer