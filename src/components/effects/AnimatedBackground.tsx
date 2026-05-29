const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 overflow-hidden z-0">

      {/* ORB 1 */}
      <div
        className="
          absolute
          top-[-100px]
          left-[-100px]
          w-[500px]
          h-[500px]
          bg-cyan-400/40
          rounded-full
          blur-[100px]
          animate-blob
        "
      />

      {/* ORB 2 */}
      <div
        className="
          absolute
          bottom-[-100px]
          right-[-100px]
          w-[500px]
          h-[500px]
          bg-blue-500/40
          rounded-full
          blur-[100px]
          animate-blob2
        "
      />

      {/* CENTER LIGHT */}
      <div
        className="
          absolute
          top-1/2
          left-1/2
          -translate-x-1/2
          -translate-y-1/2
          w-[300px]
          h-[300px]
          bg-cyan-300/20
          rounded-full
          blur-[80px]
          animate-pulse
        "
      />

    </div>
  )
}

export default AnimatedBackground