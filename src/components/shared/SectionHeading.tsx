type SectionHeadingProps = {
  title: string
  subtitle?: string
}

const SectionHeading = ({
  title,
  subtitle,
}: SectionHeadingProps) => {
  return (
    <div className="mb-14">
      {subtitle && (
        <p
          className="
            text-cyan-400
            uppercase
            tracking-[4px]
            text-sm
            mb-3
          "
        >
          {subtitle}
        </p>
      )}

      <h2
        className="
          text-4xl
          md:text-5xl
          font-bold
          font-orbitron
          glow-text
        "
      >
        {title}
      </h2>
    </div>
  )
}

export default SectionHeading