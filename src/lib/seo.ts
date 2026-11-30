import type { Metadata } from "next"

type PageMetadata = {
  [key: string]: Metadata
}

export const siteMetadata: PageMetadata = {
  home: {
    title: "Owen Bick",
    description: "Owen Bick is an engineering manager in Austin. He writes about engineering leadership.",
    openGraph: {
      title: "Owen Bick",
      description: "Owen Bick is an engineering manager in Austin. He writes about engineering leadership.",
    },
  },
  about: {
    title: "About – Owen Bick",
    description: "About Owen Bick, an engineering manager in Austin.",
    openGraph: {
      title: "About – Owen Bick",
      description: "About Owen Bick, an engineering manager in Austin.",
    },
  },
  resume: {
    title: "Resume – Owen Bick",
    description: "Owen Bick's resume.",
    openGraph: {
      title: "Resume – Owen Bick",
      description: "Owen Bick's resume.",
    },
  },
  journal: {
    title: "Blog – Owen Bick",
    description: "Notes on engineering leadership.",
    openGraph: {
      title: "Blog – Owen Bick",
      description: "Notes on engineering leadership.",
    },
  },
  reviews: {
    title: "Reviews – Owen Bick",
    description: "Things Owen Bick has rated out of five stars.",
    openGraph: {
      title: "Reviews – Owen Bick",
      description: "Things Owen Bick has rated out of five stars.",
    },
  },
  speaking: {
    title: "Speaking – Owen Bick",
    description: "Owen Bick gives talks on engineering leadership.",
    openGraph: {
      title: "Speaking – Owen Bick",
      description: "Owen Bick gives talks on engineering leadership.",
    },
  },
  contact: {
    title: "Contact – Owen Bick",
    description: "How to reach Owen Bick.",
    openGraph: {
      title: "Contact – Owen Bick",
      description: "How to reach Owen Bick.",
    },
  },
}
