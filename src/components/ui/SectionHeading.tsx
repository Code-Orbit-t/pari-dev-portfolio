type SectionHeadingProps = {
  title: string
  subtitle: string
}

const SectionHeading = ({
  title,
  subtitle,
}: SectionHeadingProps) => {
  return (
    <div className="text-center">

      <p
        className="
          text-cyan-400
          uppercase
          tracking-[0.3em]
          text-sm
          mb-4
        "
      >
        Portfolio Section
      </p>

      <h2
        className="
          text-4xl
          md:text-5xl
          font-bold
          text-white
        "
      >
        {title}
      </h2>

      <p
        className="
          max-w-2xl
          mx-auto
          mt-5
          text-slate-400
          leading-relaxed
        "
      >
        {subtitle}
      </p>

    </div>
  )
}

export default SectionHeading