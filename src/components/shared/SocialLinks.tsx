import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
} from "react-icons/fa"

const socials = [
  {
    icon: FaGithub,

    link: "https://github.com/Code-Orbit-t",
  },

  {
    icon: FaLinkedin,

    link: "https://www.linkedin.com/in/pari-singh-4b66b2327/",
  },

  {
    icon: FaInstagram,

    link: "https://instagram.com/pari.singh__19",
  },
]

const SocialLinks = () => {
  return (
    <div
      className="
        flex
        items-center
        gap-4
      "
    >

      {socials.map((item, index) => {

        const Icon = item.icon

        return (
          <a
            key={index}

            href={item.link}

            target="_blank"

            className="
              w-12
              h-12

              rounded-2xl

              glass-card

              flex
              items-center
              justify-center

              text-cyan-300

              hover:scale-110
              hover:bg-cyan-400/10

              transition-all
              duration-300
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