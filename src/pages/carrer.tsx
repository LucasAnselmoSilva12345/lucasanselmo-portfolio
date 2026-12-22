import { useTranslation } from "react-i18next";
import { List } from "../components/career";
import { useSeo } from "../hooks/use-seo";

export function Carrer() {
  const { t } = useTranslation();
  useSeo({
    titleKey: "career.title",
    descriptionKey: "career.description",
    path: "/career",
  });

  return (
    <section className="w-full mt-6 mb-2 md:max-w-3xl md:mx-auto space-y-5">
      <div>
        <h1 className="text-lg font-nunito font-semibold">
          {t("career.title")}
        </h1>
        <p className="text-sm font-nunito font-normal text-neutral-700">
          {t("career.description")}
        </p>
      </div>
      <List />
    </section>
  );
}
