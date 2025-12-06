const BASE_IMAGE_URL = "https://candrandika.my.id"
const PROJECTS = [
  {
    title: "Game List",
    description:
      "A list of web-based games I’ve created on my own, mostly using vanilla JavaScript.",
    technologies: ["HTML", "CSS", "JavaScript"],
    links: [
      { title: "Website", url: "https://candrandika.github.io" },
      {
        title: "Github",
        url: "https://www.github.com/Candrandika/candrandika.github.io",
      },
    ],
    image: "/assets/projects/GameList.webp",
    showInHome: true,
    year: [2022, 2025],
  },
  {
    title: "AnimeSea",
    description:
      "an application that offers a curated and searchable list of anime titles, allowing users to discover, track, and explore their favorite shows—similar to MyAnimeList.",
    technologies: ["NextJs", "Tailwind"],
    links: [
      { title: "Website", url: "https://anime-sea.vercel.app" },
      { title: "Github", url: "https://www.github.com/Candrandika/animesea" },
    ],
    image: "/assets/projects/AnimeSea.webp",
    showInHome: true,
    year: 2023,
  },
  {
    title: "Progreso",
    description:
      "An app to track progress on anything—events, activities, journals, and more. Helping users stay organized and motivated across all areas of life",
    technologies: ["Laravel", "Vuejs", "Bootstrap"],
    links: [
      { title: "Github", url: "https://www.github.com/Candrandika/Progreso" },
    ],
    image: "/assets/projects/Progreso.webp",
    showInHome: true,
    year: 2022,
  },
  {
    title: "Rebook",
    description:
      "A web app to review & rate books. Built with Laravel for the API and Vue.js for the UI.",
    technologies: ["Laravel", "Vuejs", "Bootstrap"],
    links: [
      { title: "Github", url: "https://github.com/Candrandika/Review-Buku" },
    ],
    image: "/assets/projects/Rebook.webp",
    showInHome: false,
    year: 2022,
  },
  {
    title: "KuraWork",
    description:
      "An online marketplace for courses and services—like Udemy meets Fiverr, built with Next.js and Golang.",
    technologies: ["NextJs", "Tailwind", "Go"],
    links: [{ title: "Website", url: "https://kurawork.com" }],
    image: "/assets/projects/Kurawork.webp",
    showInHome: false,
    year: 2025,
  },
  {
    title: "GetEvent",
    description:
      "A web platform for managing events and invitations, built to simplify planning and guest tracking.",
    technologies: ["Laravel", "Bootstrap"],
    links: [],
    image: "/assets/projects/GetEvent.webp",
    showInHome: false,
    year: 2022,
  },
  {
    title: "Kelas Industri",
    description:
      "an LMS app designed for industry classes, focused on hands-on programming learning",
    technologies: ["Laravel", "Bootstrap"],
    links: [{ title: "Website", url: "https://class.hummatech.com" }],
    image: "/assets/projects/KelasIndustri.webp",
    showInHome: false,
    year: 2022,
  },
  {
    title: "School Managemen System",
    description:
      "A school management app that tracks student attendance, dicipline records, and daily operation.",
    technologies: ["Laravel", "Bootstrap"],
    links: [],
    image: "/assets/projects/SIM.webp",
    showInHome: false,
    year: 2023,
  },
  {
    title: "CIG-App",
    description:
      "A factory management app for cigarette production, covering everything from manufacturing to finance.",
    technologies: ["Laravel", "Bootstrap"],
    links: [],
    image: "/assets/projects/CIG-App.webp",
    showInHome: false,
    year: 2023,
  },
  {
    title: "Sipjaki",
    description:
      "A joint system enhancing access, transparency, and networking for construction service businesses across national and local levels.",
    technologies: ["Laravel", "Bootstrap"],
    links: [{ title: "Website", url: "https://sipjaki.pasuruankab.com" }],
    image: "/assets/projects/Sipjaki.webp",
    showInHome: false,
    year: 2024,
  },
  {
    title: "Product Distribution & Finance App",
    description:
      "A web app for managing plastic product distribution, sales transactions, and financial tracking—including debt and payment collections—designed to streamline supply chain operations.",
    technologies: ["React", "Laravel", "Bootstrap"],
    links: [],
    image: "/assets/projects/Plasindo.webp",
    showInHome: false,
    year: [2024, 2025],
  },
  {
    title: "MiJurnal",
    description:
      "A journal logging system for teachers and tutors to track and manage their teaching activities and sessions.",
    technologies: ["Laravel", "Bootstrap"],
    links: [{ title: "Website", url: "https://mijurnal.com" }],
    image: "/assets/projects/MiJurnal.webp",
    showInHome: false,
    year: 2024,
  },
  {
    title: "Wholesale POS System",
    description:
      "POS software for wholesalers, complete with inventory tracking, sales management, and debt collection features.",
    technologies: ["Laravel", "Bootstrap"],
    links: [],
    image: "/assets/projects/HJ.webp",
    showInHome: false,
    year: 2024,
  },
];