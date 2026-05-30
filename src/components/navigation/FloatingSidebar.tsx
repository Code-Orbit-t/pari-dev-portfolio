import { useEffect, useState } from "react"

import { motion } from "framer-motion"

import {
  Home,
  User,
  Code2,
  FolderOpen,
  Mail,
} from "lucide-react"

const links = [
  {
    id: "home",
    icon: Home,
  },

  {
    id: "about",
    icon: User,
  },

  {
    id: "skills",
    icon: Code2,
  },

  {
    id: "projects",
    icon: FolderOpen,
  },

  {
    id: "contact",
    icon: Mail,
  },
]

const FloatingSidebar = () => {
  const [activeSection, setActiveSection] =
    useState("home")

  useEffect(() => {
    const handleScroll = () => {
      const sections =
        document.querySelectorAll("section")

      sections.forEach((section) => {
        const top = section.offsetTop - 200

        const height = section.offsetHeight

        const id = section.getAttribute("id")

        if (
          window.scrollY >= top &&
          window.scrollY < top + height
        ) {
          setActiveSection(id || "home")
        }
      })
    }

    window.addEventListener(
      "scroll",
      handleScroll
    )

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      )
  }, [])

  return (
    <motion.div
      initial={{
        opacity: 0,
        x: -50,
      }}

      animate={{
        opacity: 1,
        x: 0,
      }}

      transition={{
        duration: 0.6,
      }}

      className="
        hidden
        md:flex

        fixed
        left-6
        top-1/2
        -translate-y-1/2

        z-50
      "
    >

      <div
        className="
          flex
          flex-col
          gap-5

          p-4

          rounded-[2rem]

          glass-card
        "
      >

        {links.map((item) => {
          const Icon = item.icon

          const isActive =
            activeSection === item.id

          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`
                w-12
                h-12

                rounded-2xl

                flex
                items-center
                justify-center

                transition-all
                duration-300

                ${
                  isActive
                    ? `
                      bg-cyan-400/20
                      text-cyan-300

                      shadow-[0_0_20px_rgba(34,211,238,0.35)]
                    `
                    : `
                      text-slate-400

                      hover:bg-cyan-400/10
                      hover:text-cyan-300
                      hover:scale-110
                    `
                }
              `}
            >
              <Icon size={20} />
            </a>
          )
        })}

      </div>

    </motion.div>
  )
}

export default FloatingSidebar