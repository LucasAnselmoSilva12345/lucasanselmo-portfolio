import { useTranslation } from "react-i18next";
import { ExternalLinkIcon, DownloadIcon } from "@radix-ui/react-icons";
import cvPt from "../assets/files/curriculo-lucas-anselmo-moraes-da-silva.pdf";
import cvEn from "../assets/files/lucas-anselmo-curriculum.pdf";
import { LinkedInIcon } from "../components/network-icons/linkedin";
import { GithubIcon } from "../components/network-icons/github";
import { useSeo } from "../hooks/use-seo";

export function Contact() {
  const { t, i18n } = useTranslation();
  useSeo({
    titleKey: "contact.title",
    descriptionKey: "contact.description",
    path: "/contact",
  });

  const isPt = i18n.language.startsWith("pt");
  const cvFile = isPt ? cvPt : cvEn;

  return (
    <section className="w-full mt-6 mb-2 md:max-w-3xl md:mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-nunito font-extrabold">
          {t("contact.title")}
        </h1>
        <p className="mt-1 text-sm font-nunito text-neutral-700">
          {t("contact.description")}
        </p>
      </div>

      <div className="relative overflow-hidden rounded-2xl bg-ink p-6 md:p-8 text-white shadow-xl">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-brand-500/30 blur-3xl animate-float"
        />
        <div className="relative">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse-dot" />
            {t("hero.available")}
          </span>
          <h3 className="mt-4 text-2xl md:text-3xl font-extrabold">
            {t("contact.cta_title")}
          </h3>
          <p className="mt-2 max-w-xl text-neutral-300">
            {t("contact.cta_text")}
          </p>
          <a
            href="https://www.linkedin.com/in/lucas-anselmo-desenvolvedor/"
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-brand-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-sky-800 hover:-translate-y-0.5"
          >
            <LinkedInIcon />
            {t("contact.linkedin_cta")}
            <span className="sr-only">{t("a11y.new_tab")}</span>
          </a>
        </div>
      </div>

      <ul className="grid gap-3 sm:grid-cols-2">
        <li>
          <a
            href="https://github.com/LucasAnselmoSilva12345"
            target="_blank"
            rel="noreferrer"
            className="flex h-full items-center justify-between gap-3 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:border-brand-500 hover:shadow-md"
          >
            <span className="flex items-center gap-3 font-nunito font-bold">
              <GithubIcon />
              GitHub
            </span>
            <ExternalLinkIcon aria-hidden="true" />
            <span className="sr-only">{t("a11y.new_tab")}</span>
          </a>
        </li>
        <li>
          <a
            href={cvFile}
            download={isPt ? "CURRICULO-LUCAS-ANSELMO" : "RESUME-LUCAS-ANSELMO"}
            className="flex h-full items-center justify-between gap-3 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:border-brand-500 hover:shadow-md"
          >
            <span className="flex items-center gap-3 font-nunito font-bold">
              <DownloadIcon aria-hidden="true" />
              {t("curriculum.title")}
              <span className="sr-only"> {t("a11y.download_hint")}</span>
            </span>
          </a>
        </li>
      </ul>
    </section>
  );
}
