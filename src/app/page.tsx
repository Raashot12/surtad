import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";
import WindowStudio from "@/components/home/WindowStudio";
import RecentProjects from "@/components/home/RecentProjects";
import Process from "@/components/home/Process";
import Team from "@/components/home/Team";
import Faq from "@/components/home/Faq";
import Contact from "@/components/home/Contact";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Services />
      <WindowStudio />
      <RecentProjects />
      <Process />
      <Team />
      <Faq />
      <Contact />
      <WhatsAppFloat />
    </main>
  );
}
