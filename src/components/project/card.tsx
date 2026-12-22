import { useTranslation } from "react-i18next";
import { ExternalLinkIcon } from "@radix-ui/react-icons";
import { IProjectsData } from "../../utils/IProject";

type CardProps = IProjectsData & { className?: string };

export function Card({
  title,
  technologies,
  image,
  description,
  code,
  period,
  status,
  role,
  team,
  links,
  className = "",
}: CardProps) {
  const { t } = useTranslation();
  // Títulos de projetos de cliente são nomes próprios; os demais são chaves i18n.
  const displayTitle = title.startsWith("projects.") ? t(title) : title;

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:border-brand-500 hover:shadow-md ${className}`}
    >
      {image && (
        <img
          src={image.src}
          alt={image.alt}
          loading="lazy"
          className="w-full transition duration-300 group-hover:scale-[1.02]"
        />
      )}

      <div className="flex flex-1 flex-col gap-4 p-4">
        <div className="flex flex-col gap-2">
          {(code || period || status) && (
            <div className="flex flex-wrap items-center gap-2 text-xs font-nunito font-semibold">
              {period && <span className="text-neutral-600">{period}</span>}
              {status && (
                <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-emerald-800">
                  {t(status)}
                </span>
              )}
              {code && (
                <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-neutral-600">
                  {code}
                </span>
              )}
            </div>
          )}

          <h3 className="text-base font-nunito font-bold lg:text-lg">
            {displayTitle}
          </h3>

          <ul
            className="flex flex-wrap items-center gap-2"
            aria-label={t("a11y.tech_list")}
          >
            {technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-md bg-ink px-2 py-1 text-xs font-semibold font-nunito text-white"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>

        <p
          className={`w-full text-sm leading-relaxed text-neutral-700 font-nunito ${
            image ? "line-clamp-3" : ""
          }`}
        >
          {t(description)}
        </p>

        {(role || team) && (
          <dl className="space-y-1 border-t border-neutral-100 pt-3 text-sm font-nunito">
            {role && (
              <div className="flex gap-2">
                <dt className="font-bold">{t("projects.role_label")}:</dt>
                <dd className="text-neutral-700">{t(role)}</dd>
              </div>
            )}
            {team && (
              <div className="flex gap-2">
                <dt className="font-bold">{t("projects.team_label")}:</dt>
                <dd className="text-neutral-700">{t(team)}</dd>
              </div>
            )}
          </dl>
        )}

        {links.length > 0 && (
          <div className="mt-auto flex w-full items-center gap-4">
            {links.map((link) => (
              <a
                target="_blank"
                rel="noreferrer"
                key={link.url}
                href={link.url}
                className="flex items-center gap-1 text-sm font-nunito font-bold text-brand-700 transition hover:text-brand-600 hover:underline underline-offset-4"
              >
                {t(link.label)} <ExternalLinkIcon aria-hidden="true" />
                <span className="sr-only">{t("a11y.new_tab")}</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
