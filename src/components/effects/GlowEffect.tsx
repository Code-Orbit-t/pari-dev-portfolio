const GlowEffect = () => {
  return (
    <>
      {/* TOP LEFT */}
      <div
        className="
          fixed
          top-[-120px]
          left-[-120px]
          w-[300px]
          h-[300px]
          bg-cyan-400/20
          blur-[120px]
          rounded-full
          pointer-events-none
          z-0
        "
      />

      {/* TOP RIGHT */}
      <div
        className="
          fixed
          top-[10%]
          right-[-100px]
          w-[280px]
          h-[280px]
          bg-purple-500/20
          blur-[120px]
          rounded-full
          pointer-events-none
          z-0
        "
      />

      {/* BOTTOM */}
      <div
        className="
          fixed
          bottom-[-120px]
          left-1/2
          -translate-x-1/2
          w-[350px]
          h-[350px]
          bg-cyan-500/10
          blur-[140px]
          rounded-full
          pointer-events-none
          z-0
        "
      />
    </>
  )
}

export default GlowEffect