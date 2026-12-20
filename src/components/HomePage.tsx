import type { Lang } from "@/lib/i18n";
import { getContent } from "@/data/content";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Research from "@/components/sections/Research";
import Skills from "@/components/sections/Skills";
import Education from "@/components/sections/Education";
import Certificates from "@/components/sections/Certificates";
import Achievement from "@/components/sections/Achievement";
import Contact from "@/components/sections/Contact";
import BackToTop from "@/components/ui/BackToTop";
import AccessibilityMenu from "@/components/ui/AccessibilityMenu";

export default function HomePage({ lang }: { lang: Lang }) {
  const { t, navItems } = getContent(lang);

  return (
    <div lang={lang}>
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-contrast"
      >
        {t.skipLink}
      </a>
      <Navbar lang={lang} navItems={navItems} t={t.nav} />
      <Hero lang={lang} />
      <About lang={lang} />
      <Experience lang={lang} />
      <Projects lang={lang} />
      <Research lang={lang} />
      <Skills lang={lang} />
      <Education lang={lang} />
      <Certificates lang={lang} />
      <Achievement lang={lang} />
      <Contact lang={lang} />
      <Footer />
      <BackToTop label={t.nav.backToTop} />
      <AccessibilityMenu t={t.a11y} />
    </div>
  );
}
