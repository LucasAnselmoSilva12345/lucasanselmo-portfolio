import { useTranslation } from "react-i18next";
import { v4 as uuidv4 } from "uuid";
import { NavLink } from "react-router";

interface NavLink {
  id: string;
  to: string;
  label: string;
}

const navLinks: NavLink[] = [
  {
    id: uuidv4(),
    to: "/career",
    label: "header.carrer",
  },
  {
    id: uuidv4(),
    to: "/projects",
    label: "header.projects",
  },
  {
    id: uuidv4(),
    to: "/contact",
    label: "header.contact",
  },
];

interface MainNavProps {
  ariaLabel: string;
  className?: string;
}

export function MainNav({
  ariaLabel,
  className = "flex items-center gap-2",
}: MainNavProps) {
  const { t } = useTranslation();

  return (
    <nav aria-label={ariaLabel}>
      <ul className={className}>
        {navLinks.map((params) => (
          <li key={params.id}>
            <NavLink
              to={params.to}
              className={({ isActive }) =>
                `rounded-lg px-3 py-1.5 text-base font-nunito font-semibold transition-colors ${
                  isActive
                    ? "bg-ink text-white"
                    : "text-neutral-700 hover:bg-neutral-200/70"
                }`
              }
            >
              {t(params.label)}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
