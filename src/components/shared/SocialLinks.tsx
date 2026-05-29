import { socials } from "@/constants/socials"

const SocialLinks = () => {
  return (
    <div className="flex gap-4">

      {socials.map((social, index) => {
        const Icon = social.icon

        return (
          <a
            key={index}
            href={social.link}
            target="_blank"
            className="
              w-12
              h-12
              rounded-full
              glass-card
              flex
              items-center
              justify-center
              hover:scale-110
              hover:text-cyan-400
              transition-all
            "
          >
            <Icon size={20} />
          </a>
        )
      })}

    </div>
  )
}

export default SocialLinks