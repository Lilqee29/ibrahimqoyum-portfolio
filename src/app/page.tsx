import Hero from "@/components/home/Hero";
import SkillsReveal from "@/components/home/SkillsReveal";
import FeaturedWork from "@/components/home/FeaturedWork";
import WhyChooseMe from "@/components/home/WhyChooseMe";

export default function Home() {
  return (
    <main>
      <Hero />
      <SkillsReveal />
      <FeaturedWork />
      <WhyChooseMe />
    </main>
  );
}
