import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import cvPt from "../assets/files/curriculo-lucas-anselmo-moraes-da-silva.pdf";
import cvEn from "../assets/files/lucas-anselmo-curriculum.pdf";
import { Download } from "../assets/svg/download";

interface FooterLink {
  to: string;
  label: string;
}

const footerLink: FooterLink[] = [
  {
    to: "/projects",
    label: "footer.projects",
  },
  {
    to: "/articles",
    label: "footer.articles",
  },
  {
    to: "/social-networks",
    label: "footer.social_network",
  },
  {
    to: "/contact",
    label: "header.contact",
  },
];

export function Footer() {
  const { t, i18n } = useTranslation();

  const language = i18n.language.startsWith("pt") ? "pt-BR" : "en";

  const cvFile = language === "pt-BR" ? cvPt : cvEn;

  return (
    <footer className="w-full mt-10 mb-4 md:max-w-3xl md:mx-auto flex justify-between gap-4 rounded-2xl bg-white border border-neutral-200 p-5 shadow-sm">
      <div>
        <nav aria-label={t("a11y.footer_nav")}>
        <ul className="space-y-3">
          {footerLink.map((params) => (
            <li key={params.to}>
              <Link
                to={params.to}
                className="text-base font-nunito font-normal transition-all duration-200 ease-in-out hover:text-brand-700 hover:underline underline-offset-4"
              >
                {t(params.label)}
              </Link>
            </li>
          ))}
        </ul>
        </nav>
      </div>
      <div>
        <a
          href={cvFile}
          download={
            language === "pt-BR"
              ? "CURRICULO-LUCAS-ANSELMO"
              : "RESUME-LUCAS-ANSELMO"
          }
          className="self-start p-4 flex items-center justify-between gap-3 text-base font-nunito font-bold rounded-lg bg-ink text-white transition-all duration-200 ease-in-out hover:bg-brand-700 hover:-translate-y-0.5"
        >
          {t("curriculum.title")}
          <span className="sr-only">{t("a11y.download_hint")}</span>
          <Download />
        </a>
      </div>
    </footer>
  );
}
