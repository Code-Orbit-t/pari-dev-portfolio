import Particles from "@tsparticles/react"

const ParticleBackground = () => {
  return (
    <Particles
      id="tsparticles"

      options={{
        background: {
          color: {
            value: "transparent",
          },
        },

        fpsLimit: 60,

        particles: {
          color: {
            value: "#22d3ee",
          },

          links: {
            color: "#22d3ee",

            distance: 120,

            enable: true,

            opacity: 0.2,

            width: 1,
          },

          move: {
            enable: true,

            speed: 1,
          },

          number: {
            value: 45,
          },

          opacity: {
            value: 0.2,
          },

          size: {
            value: {
              min: 1,
              max: 3,
            },
          },
        },

        detectRetina: true,
      }}

      className="
        fixed
        inset-0
        -z-10
      "
    />
  )
}

export default ParticleBackground