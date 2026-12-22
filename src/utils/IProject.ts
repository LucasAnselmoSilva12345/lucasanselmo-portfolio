export interface IProjectsData {
  title: string;
  technologies: string[];
  image?: {
    src: string;
    alt: string;
  };
  description: string;
  /** Código do projeto (ex.: código interno de P&D) */
  code?: string;
  /** Período, ex.: "2025 - 2026" */
  period?: string;
  /** Chave i18n da situação (ex.: concluído) */
  status?: string;
  /** Chave i18n do seu papel no projeto */
  role?: string;
  /** Chave i18n da equipe */
  team?: string;
  links: {
    label: string;
    url: string;
    iconClassName: string;
  }[];
}

export interface ICompanyProjects {
  company: string;
  /** Chave i18n do cargo */
  role: string;
  period: string;
  projects: IProjectsData[];
}
