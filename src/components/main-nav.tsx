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

export function MainNav() {
  const { t } = useTranslation();

  return (
    <nav>
      <ul className="flex items-center gap-2">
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
