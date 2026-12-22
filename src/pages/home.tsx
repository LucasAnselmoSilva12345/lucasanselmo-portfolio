import { Hero } from "../components/hero";
import { useSeo } from "../hooks/use-seo";
import { ProfileOverview } from "../components/profile-overview";
import { TechStack } from "../components/tech-stack";

export function Home() {
  useSeo({ path: "/" });

  return (
    <section className="w-full mt-6 mb-2 md:max-w-3xl md:mx-auto space-y-8">
      <Hero />
      <ProfileOverview />
      <TechStack />
    </section>
  );
}
