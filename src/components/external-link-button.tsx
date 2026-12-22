import { ComponentProps } from "react";
import { useTranslation } from "react-i18next";

type SpanControlType = ComponentProps<"span">;
export function Control(props: SpanControlType) {
  return (
    <span
      className="flex items-center gap-4 text-base font-nunito font-normal"
      {...props}
    />
  );
}

type ExternalLinkButtonType = ComponentProps<"a">;
export function Root({ children, ...props }: ExternalLinkButtonType) {
  const { t } = useTranslation();

  return (
    <a
      className="w-full p-3 flex items-center justify-between text-neutral-800 border rounded-sm border-neutral-500 bg-white transition-all duration-200 ease-in-out hover:bg-slate-100"
      target="_blank"
      rel="noreferrer"
      {...props}
    >
      {children}
      <span className="sr-only">{t("a11y.new_tab")}</span>
    </a>
  );
}
