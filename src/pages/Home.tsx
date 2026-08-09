import { Hero } from "../components/Hero";
import { Objections } from "../components/Objections";
import { Tiers } from "../components/Tiers";
import { Process } from "../components/Process";
import { Craftsmanship } from "../components/Craftsmanship";
import { About } from "../components/About";
import { LeadForm } from "../components/LeadForm";

export default function Home() {
  return (
    <main>
      <Hero />
      <Objections />
      <Tiers />
      <Process />
      <Craftsmanship />
      <About />
      <LeadForm />
    </main>
  );
}
