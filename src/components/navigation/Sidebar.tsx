import { useState } from "react"

import {
  Menu,
  X,
} from "lucide-react"

import { navLinks } from "@/constants/navLinks"

import useActiveSection from "@/hooks/useActiveSection"

const Sidebar = () => {
  const active = useActiveSection()

  const [open, setOpen] = useState(false)

  return (
    <>
      {/* MOBILE BUTTON */}
      <button
        onClick={() => setOpen(!open)}
        className="
          md:hidden
          fixed
          top-6
          right-6
          z-[999]
          glass-card
          p-3
          rounded-xl
        "
      >
        {open ? <X /> : <Menu />}
      </button>

      {/* DESKTOP SIDEBAR */}
      <aside
        className="
          hidden
          md:block
          fixed
          left-6
          top-1/2
          -translate-y-1/2
          z-50
        "
      >
        <div
          className="
            glass-card
            rounded-full
            px-3
            py-5
            flex
            flex-col
            gap-5
          "
        >
          {navLinks.map((link) => {
            const Icon = link.icon

            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`
                  group
                  relative
                  flex
                  items-center
                  justify-center
                  w-12
                  h-12
                  rounded-full
                  transition-all
                  duration-300

                  ${
                    active === link.id
                      ? "text-cyan-400 bg-cyan-400/10"
                      : "text-slate-300"
                  }

                  hover:text-white
                  hover:bg-cyan-400/10
                `}
              >
                <Icon size={20} />

                <span
                  className="
                    absolute
                    left-16
                    opacity-0
                    group-hover:opacity-100
                    bg-slate-900
                    text-white
                    text-sm
                    px-3
                    py-1
                    rounded-lg
                    whitespace-nowrap
                    transition-all
                  "
                >
                  {link.label}
                </span>
              </a>
            )
          })}
        </div>
      </aside>

      {/* MOBILE MENU */}
      <div
        className={`
          fixed
          inset-0
          z-[998]
          bg-black/60
          backdrop-blur-md
          transition-all
          duration-300

          ${
            open
              ? "opacity-100 visible"
              : "opacity-0 invisible"
          }
        `}
      >
        <div
          className="
            absolute
            top-0
            right-0
            h-full
            w-[260px]
            glass-card
            p-8
            flex
            flex-col
            gap-6
          "
        >
          {navLinks.map((link) => {
            const Icon = link.icon

            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                className={`
                  flex
                  items-center
                  gap-4
                  text-lg
                  transition-all

                  ${
                    active === link.id
                      ? "text-cyan-400"
                      : "text-slate-300"
                  }

                  hover:text-cyan-400
                `}
              >
                <Icon size={22} />

                {link.label}
              </a>
            )
          })}
        </div>
      </div>
    </>
  )
}

export default Sidebar