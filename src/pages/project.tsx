import { useTranslation } from "react-i18next";
import { List } from "../components/project";
import { useSeo } from "../hooks/use-seo";

export function Project() {
  const { t } = useTranslation();
  useSeo({
    titleKey: "projects.title",
    descriptionKey: "projects.description",
    path: "/projects",
  });

  return (
    <section className="w-full mt-6 mb-2 md:max-w-3xl md:mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-nunito font-extrabold">
          {t("projects.title")}
        </h1>
        <p className="mt-1 text-sm font-nunito font-normal text-neutral-700">
          {t("projects.description")}
        </p>
      </div>
      <List />
    </section>
  );
}
