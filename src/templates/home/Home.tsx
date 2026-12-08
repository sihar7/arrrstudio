import type { Dictionary, Locale } from "@/utils/i18n";
import Header from "./_components/Header";
import Hero from "./_components/Hero";
import Stats from "./_components/Stats";
import Work from "./_components/Work";
import Team from "./_components/Team";
import Craft from "./_components/Craft";
import Contact from "./_components/Contact";
import Footer from "./_components/Footer";
import RevealObserver from "@/components/motion/RevealObserver";
import TabTitle from "@/components/shared/TabTitle";
import BackToTop from "@/components/shared/BackToTop";
import { sections } from "./_constants/sections";

// "Nova": panel kaca di atas angkasa navy. Hero → angka → karya → tim → keahlian → kontak → footer.
export default function Home({ lang, t }: { lang: Locale; t: Dictionary }) {
  return (
    <>
      <div aria-hidden className="sky" />
      <Header lang={lang} t={t.nav} />
      <main id="main" tabIndex={-1} className="mx-auto flex max-w-[1240px] flex-col gap-5 px-3 pb-6 pt-24 outline-none sm:gap-6 sm:px-6 lg:pt-28">
        <Hero t={t.hero} />
        <Stats t={t.stats} />
        <Work t={t.work} />
        <Team t={t.team} />
        <Craft t={t.craft} />
        <Contact t={t.contact} />
      </main>
      <Footer t={t.footer} />
      <BackToTop label={t.nav.backToTop} />
      <RevealObserver />
      <TabTitle base={t.meta.title} away={t.meta.away} sections={Object.fromEntries(sections.map((id) => [id, t.nav[id]]))} />
    </>
  );
}
