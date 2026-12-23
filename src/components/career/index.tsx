import { experiences } from "../../data/experiencesData";
import { Card } from "./card";

export function List() {
  return (
    <ul className="space-y-2">
      {experiences.map((experience) => (
        <li key={`${experience.company}-${experience.period}`}>
          <Card {...experience} />
        </li>
      ))}
    </ul>
  );
}
