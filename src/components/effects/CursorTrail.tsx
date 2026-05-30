import { useEffect, useState } from "react"

import { motion } from "framer-motion"

const CursorTrail = () => {

  const [points, setPoints] =
    useState<
      { x: number; y: number }[]
    >([])

  useEffect(() => {

    const moveHandler = (
      e: MouseEvent
    ) => {

      setPoints((prev) => [

        ...prev.slice(-12),

        {
          x: e.clientX,
          y: e.clientY,
        },
      ])
    }

    window.addEventListener(
      "mousemove",
      moveHandler
    )

    return () => {
      window.removeEventListener(
        "mousemove",
        moveHandler
      )
    }

  }, [])

  return (
    <>
      {points.map((point, index) => (
        <motion.div

          key={index}

          initial={{
            opacity: 0.8,
            scale: 1,
          }}

          animate={{
            opacity: 0,
            scale: 0,
          }}

          transition={{
            duration: 0.8,
          }}

          className="
            fixed

            w-4
            h-4

            rounded-full

            bg-cyan-400/40

            blur-sm

            pointer-events-none

            z-[999]
          "

          style={{
            left: point.x,
            top: point.y,
          }}
        />
      ))}
    </>
  )
}

export default CursorTrail