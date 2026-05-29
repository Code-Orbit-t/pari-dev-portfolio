type GlowButtonProps = {
  children: React.ReactNode
  primary?: boolean
}

const GlowButton = ({
  children,
  primary,
}: GlowButtonProps) => {
  return (
    <button
      className={`
        relative
        overflow-hidden
        px-7
        py-3
        rounded-xl
        font-semibold
        transition-all
        duration-300
        border

        ${
          primary
            ? `
              bg-cyan-400
              text-black
              border-cyan-300
              hover:shadow-[0_0_30px_rgba(34,211,238,0.7)]
              hover:scale-105
            `
            : `
              border-cyan-400/30
              text-white
              hover:bg-cyan-400/10
              hover:border-cyan-300
              hover:shadow-[0_0_20px_rgba(34,211,238,0.3)]
              hover:scale-105
            `
        }
      `}
    >
      <span className="relative z-10">
        {children}
      </span>

      {/* SHINE EFFECT */}
      <span
        className="
          absolute
          inset-0
          translate-x-[-120%]
          hover:translate-x-[120%]
          transition-transform
          duration-1000
          bg-gradient-to-r
          from-transparent
          via-white/20
          to-transparent
        "
      />
    </button>
  )
}

export default GlowButton