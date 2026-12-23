import { useTranslation } from "react-i18next";

export function ProfileOverview() {
  const { t } = useTranslation();

  const paragraphs = t("profile.paragraphs", {
    returnObjects: true,
  }) as string[];

  return (
    <div className="w-full rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
      <h2 className="mb-3 flex items-center gap-2 text-lg font-nunito font-bold">
        <span className="h-5 w-1 rounded-full bg-brand-500" />
        {t("profile.title")}
      </h2>
      <div className="space-y-3">
        {paragraphs.map((paragraph, index) => (
          <p
            key={index}
            className="text-base font-nunito font-normal leading-relaxed text-neutral-700"
          >
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  );
}
