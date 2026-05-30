import { motion } from "framer-motion"

const SectionDivider = () => {
  return (
    <div
      className="
        relative

        w-full

        py-10

        flex
        items-center
        justify-center
      "
    >

      {/* LINE */}
      <motion.div

        initial={{
          width: 0,
          opacity: 0,
        }}

        whileInView={{
          width: "70%",
          opacity: 1,
        }}

        viewport={{
          once: true,
        }}

        transition={{
          duration: 1,
        }}

        className="
          h-[1px]

          bg-gradient-to-r
          from-transparent
          via-cyan-400
          to-transparent

          shadow-[0_0_20px_rgba(34,211,238,0.5)]
        "
      />

      {/* CENTER GLOW */}
      <motion.div

        animate={{
          scale: [1, 1.4, 1],
        }}

        transition={{
          duration: 2,
          repeat: Infinity,
        }}

        className="
          absolute

          w-4
          h-4

          rounded-full

          bg-cyan-400

          shadow-[0_0_25px_rgba(34,211,238,0.8)]
        "
      />

    </div>
  )
}

export default SectionDivider