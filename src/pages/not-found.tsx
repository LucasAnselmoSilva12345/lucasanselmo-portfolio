import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { useSeo } from "../hooks/use-seo";

export function NotFound() {
  const { t } = useTranslation();
  useSeo({ titleKey: "not_found.title", path: "/404", noIndex: true });

  return (
    <section className="w-full mt-16 mb-8 md:max-w-3xl md:mx-auto text-center">
      <p className="text-7xl font-extrabold font-nunito bg-gradient-to-r from-brand-400 to-indigo-400 bg-clip-text text-transparent">
        404
      </p>
      <h1 className="mt-4 text-2xl font-nunito font-extrabold">
        {t("not_found.title")}
      </h1>
      <p className="mt-2 text-neutral-700 font-nunito">
        {t("not_found.description")}
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex rounded-lg bg-ink px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-600 hover:-translate-y-0.5"
      >
        {t("not_found.back")}
      </Link>
    </section>
  );
}
