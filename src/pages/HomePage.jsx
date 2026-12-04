import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";
import Hero from "../sections/Hero";
import About from "../sections/About";
import Services from "../sections/Services";
import Library from "../sections/Library";
import Booking from "../sections/Booking";
import Lawyers from "../sections/Lawyers";
import Contact from "../sections/Contact";
import { useLanguage } from "../hooks/useLanguage";
import Team from "../sections/Team";

export default function HomePage() {
  const { t } = useLanguage();

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-6 focus:py-3 focus:text-white"
      >
        {t.skip}
      </a>

      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <Team />
        <Library />
        <Booking />
        <Lawyers />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}