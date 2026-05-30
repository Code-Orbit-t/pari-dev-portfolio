import { motion } from "framer-motion"

const GlowOrbs = () => {
  return (
    <>
      {/* ORB 1 */}
      <motion.div

        animate={{
          x: [0, 80, 0],
          y: [0, 60, 0],
        }}

        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "linear",
        }}

        className="
          fixed

          top-[10%]
          left-[10%]

          w-[250px]
          h-[250px]

          rounded-full

          bg-cyan-400/10

          blur-3xl

          pointer-events-none

          -z-10
        "
      />

      {/* ORB 2 */}
      <motion.div

        animate={{
          x: [0, -100, 0],
          y: [0, 80, 0],
        }}

        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "linear",
        }}

        className="
          fixed

          bottom-[10%]
          right-[10%]

          w-[300px]
          h-[300px]

          rounded-full

          bg-purple-500/10

          blur-3xl

          pointer-events-none

          -z-10
        "
      />

      {/* ORB 3 */}
      <motion.div

        animate={{
          x: [0, 50, 0],
          y: [0, -70, 0],
        }}

        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "linear",
        }}

        className="
          fixed

          top-[40%]
          right-[30%]

          w-[180px]
          h-[180px]

          rounded-full

          bg-pink-500/10

          blur-3xl

          pointer-events-none

          -z-10
        "
      />
    </>
  )
}

export default GlowOrbs