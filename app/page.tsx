import { Hero } from "@/components/Hero";
import { TechStack } from "@/components/TechStack";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { Experience } from "@/components/Experience";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <TechStack />
      <ProjectShowcase />
      <Experience />
      <Contact />
    </div>
  );
}
