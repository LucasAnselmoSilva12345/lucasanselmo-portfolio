import { useTranslation } from "react-i18next";
import { companyProjects } from "../../data/projectsData";
import { Card } from "./card";

export function List() {
  const { t } = useTranslation();

  return (
    <div className="space-y-10">
      {companyProjects.map((group) => (
        <section key={group.company} aria-label={group.company}>
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4 border-b border-neutral-200 pb-2">
            <h2 className="flex items-center gap-2 text-xl font-nunito font-extrabold">
              <span
                aria-hidden="true"
                className="h-5 w-1 rounded-full bg-brand-500"
              />
              {group.company}
            </h2>
            <p className="text-sm font-nunito text-neutral-600">
              {t(group.role)} · {group.period}
            </p>
          </div>

          <div className="grid gap-3 lg:grid-cols-2">
            {group.projects.map((project) => (
              <Card
                key={project.title}
                {...project}
                className={project.image ? "" : "lg:col-span-2"}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
