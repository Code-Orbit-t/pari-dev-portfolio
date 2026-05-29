import { motion } from "framer-motion"

const LoaderScreen = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{
        delay: 2,
        duration: 0.8,
      }}
      className="
        fixed
        inset-0
        z-[9999]
        bg-[#050816]
        flex
        items-center
        justify-center
      "
    >
      <div className="text-center">

        {/* LOGO */}
        <motion.h1
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
          }}
          className="
            text-5xl
            md:text-7xl
            font-orbitron
            font-bold
            glow-text
          "
        >
          pari.dev
        </motion.h1>

        {/* LOADING BAR */}
        <div
          className="
            mt-8
            w-[220px]
            h-2
            bg-slate-800
            rounded-full
            overflow-hidden
            mx-auto
          "
        >
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{
              duration: 1.8,
            }}
            className="
              h-full
              bg-cyan-400
            "
          />
        </div>

      </div>
    </motion.div>
  )
}

export default LoaderScreen