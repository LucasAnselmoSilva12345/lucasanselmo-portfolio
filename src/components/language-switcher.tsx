import { useEffect, useId } from "react";
import { useTranslation } from "react-i18next";

const supportedLanguages = ["pt-BR", "en"] as const;
const STORAGE_KEY = "i18nextLng";

export function LanguageSwitcher() {
  const { t, i18n } = useTranslation();
  // id único: o componente aparece no header desktop e no menu mobile
  const selectId = useId();

  const normalizeLanguage = (lng: string) => {
    if ((supportedLanguages as readonly string[]).includes(lng)) return lng;

    const base = lng.split("-")[0];
    return (supportedLanguages as readonly string[]).includes(base)
      ? base
      : "en";
  };

  useEffect(() => {
    const savedLanguage = localStorage.getItem(STORAGE_KEY);

    if (savedLanguage) {
      const normalized = normalizeLanguage(savedLanguage);

      if (normalized !== i18n.language) {
        i18n.changeLanguage(normalized);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const currentLanguage = normalizeLanguage(i18n.language);

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedLanguage = event.target.value;

    i18n.changeLanguage(selectedLanguage);
    localStorage.setItem(STORAGE_KEY, selectedLanguage);
  };

  return (
    <>
      <label htmlFor={selectId} className="sr-only">
        {t("common.change_language")}
      </label>

      <div>
        <select
          id={selectId}
          value={currentLanguage}
          onChange={handleChange}
          className="appearance-none bg-white border border-neutral-400 rounded-lg py-2 px-3 text-sm font-medium text-neutral-800 hover:border-neutral-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:border-brand-700 transition cursor-pointer"
        >
          <option value="pt-BR" lang="pt-BR">
            🇧🇷 Português
          </option>
          <option value="en" lang="en">
            🇺🇸 English
          </option>
        </select>
      </div>
    </>
  );
}
