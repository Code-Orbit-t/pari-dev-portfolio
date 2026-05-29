import { motion } from "framer-motion"

import { navigationLinks } from "@/constants/navigation"

import useActiveSection from "@/hooks/useActiveSection"

const FloatingSidebar = () => {
  const activeSection =
    useActiveSection()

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
        duration: 0.7,
      }}

      className="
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
          border
          border-cyan-400/20
          bg-slate-900/50
          backdrop-blur-xl
          shadow-[0_0_40px_rgba(34,211,238,0.12)]
        "
      >
        {navigationLinks.map((item) => {
          const Icon = item.icon

          const isActive =
            activeSection === item.id

          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`
                relative
                w-14
                h-14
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
                      shadow-[0_0_25px_rgba(34,211,238,0.5)]
                    `
                    : `
                      text-slate-400
                      hover:bg-cyan-400/10
                      hover:text-cyan-300
                    `
                }
              `}
            >
              <Icon size={24} />
            </a>
          )
        })}
      </div>
    </motion.div>
  )
}

export default FloatingSidebar