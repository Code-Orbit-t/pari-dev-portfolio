import { useState } from "react"

import { motion } from "framer-motion"

import {
  Menu,
  X,
} from "lucide-react"

const links = [
  "home",
  "about",
  "skills",
  "projects",
  "contact",
]

const MobileNavbar = () => {
  const [open, setOpen] =
    useState(false)

  return (
    <div
      className="
        md:hidden

        fixed
        top-5
        right-5

        z-[999]
      "
    >

      {/* BUTTON */}
      <button
        onClick={() =>
          setOpen(!open)
        }

        className="
          w-12
          h-12

          rounded-2xl

          glass-card

          flex
          items-center
          justify-center
        "
      >
        {open
          ? <X />
          : <Menu />}
      </button>

      {/* MENU */}
      {open && (
        <motion.div

          initial={{
            opacity: 0,
            y: -20,
          }}

          animate={{
            opacity: 1,
            y: 0,
          }}

          className="
            absolute
            top-16
            right-0

            glass-card

            rounded-3xl

            p-4

            flex
            flex-col
            gap-4
          "
        >

          {links.map((link) => (
            <a
              key={link}

              href={`#${link}`}

              onClick={() =>
                setOpen(false)
              }

              className="
                capitalize

                text-slate-300

                hover:text-cyan-300

                transition-all
              "
            >
              {link}
            </a>
          ))}

        </motion.div>
      )}

    </div>
  )
}

export default MobileNavbar