import { ICompanyProjects, IProjectsData } from "../utils/IProject";

const sofaNaCaixaProjects: IProjectsData[] = [
  {
    title: "Sofá na Caixa",
    technologies: ["React", "Shopify", "TypeScript"],
    image: {
      src: "https://live.staticflickr.com/65535/54575879240_e3c6d405ee_c.jpg",
      alt: "Homepage da Sofá na Caixa",
    },
    description: "projects.project_professional.sofa_description",
    links: [
      {
        label: "projects.preview",
        url: "https://sofanacaixa.com.br",
        iconClassName: "text-sky-700",
      },
    ],
  },
  {
    title: "Eco Flame Garden",
    technologies: ["React", "Shopify", "TypeScript"],
    image: {
      src: "https://live.staticflickr.com/65535/54575542971_890cb47978_c.jpg",
      alt: "Homepage da Eco Flame Garden",
    },
    description: "projects.project_professional.eco_description",
    links: [
      {
        label: "projects.preview",
        url: "https://ecoflamegarden.com.br",
        iconClassName: "text-sky-700",
      },
    ],
  },
  {
    title: "Little Duck",
    technologies: ["React", "Shopify", "TypeScript"],
    image: {
      src: "https://live.staticflickr.com/65535/54575731439_3625a74acd_c.jpg",
      alt: "Homepage da Little Duck",
    },
    description: "projects.project_professional.ld_description",
    links: [
      {
        label: "projects.preview",
        url: "https://littleduck.com.br",
        iconClassName: "text-sky-700",
      },
    ],
  },
  {
    title: "Be.Oliver",
    technologies: ["React", "Shopify", "TypeScript"],
    image: {
      src: "https://live.staticflickr.com/65535/54574677592_d6f2da99a1_c.jpg",
      alt: "Homepage da Be.Oliver",
    },
    description: "projects.project_professional.be_description",
    links: [
      {
        label: "projects.preview",
        url: "https://beoliver.com.br",
        iconClassName: "text-sky-700",
      },
    ],
  },
];

const cpqdProjects: IProjectsData[] = [
  {
    title: "projects.cpqd.digital_twin.title",
    code: "PCPQ-2509.0136",
    period: "2025 - 2026",
    status: "projects.cpqd.digital_twin.status",
    role: "projects.cpqd.digital_twin.role",
    team: "projects.cpqd.digital_twin.team",
    technologies: ["React", "TypeScript", "Material UI"],
    description: "projects.cpqd.digital_twin.description",
    links: [],
  },
];

export const companyProjects: ICompanyProjects[] = [
  {
    company: "CPQD",
    role: "header.position",
    period: "Abr 2026 - Presente",
    projects: cpqdProjects,
  },
  {
    company: "Sofá na Caixa",
    role: "header.position",
    period: "Jan 2024 - Mar 2026",
    projects: sofaNaCaixaProjects,
  },
];
