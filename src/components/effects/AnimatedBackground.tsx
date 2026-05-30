import { motion } from "framer-motion"

const AnimatedBackground = () => {
  return (
    <div
      className="
        fixed
        inset-0

        overflow-hidden

        -z-10
      "
    >

      {/* TOP GLOW */}
      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, 50, 0],
        }}

        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "linear",
        }}

        className="
          absolute
          top-[-10%]
          left-[-10%]

          w-[500px]
          h-[500px]

          rounded-full

          bg-cyan-400/10

          blur-3xl
        "
      />

      {/* BOTTOM GLOW */}
      <motion.div
        animate={{
          x: [0, -100, 0],
          y: [0, -50, 0],
        }}

        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "linear",
        }}

        className="
          absolute
          bottom-[-10%]
          right-[-10%]

          w-[500px]
          h-[500px]

          rounded-full

          bg-purple-500/10

          blur-3xl
        "
      />

      {/* GRID */}
      <div
        className="
          absolute
          inset-0

          bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)]

          bg-[size:60px_60px]
        "
      />

    </div>
  )
}

export default AnimatedBackground