import { useTranslation } from "react-i18next";
import { Technologies } from "./technologies";

export function TechStack() {
  const { t } = useTranslation();
  return (
    <div className="w-full">
      <h2 className="mb-4 flex items-center gap-2 text-lg font-nunito font-bold">
        <span className="h-5 w-1 rounded-full bg-brand-500" />
        {t("technologies.title")}
      </h2>
      <Technologies />
    </div>
  );
}
