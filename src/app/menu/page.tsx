import Navbar from "@/components/Navbar";
import RevealOnScroll from "@/components/RevealOnScroll";
import Socials from "@/components/Socials";
import MenuBook from "./MenuBook";
import { menuPages } from "./menu-pages";
export const metadata = { title: "Catering Menu | DATIŹ", description: "The DATIŹ catering menu: rice, stews, soups, proteins, small chops and more." };
export default function MenuPage() {
  return (
    <main className="min-h-screen bg-datiz-teal text-datiz-ivory">
      <Navbar />
      <RevealOnScroll />
      <section className="px-6 pb-28 pt-40">
        <div className="text-center">
          <h1 className="hero-rise font-serif text-5xl text-datiz-ivory md:text-7xl">Our <span className="italic text-datiz-gold">Menu</span></h1>
          <div className="hero-rise hero-d1 mx-auto mt-6 flex items-center justify-center gap-4 text-datiz-gold"><span className="h-px w-16 bg-datiz-gold/60"></span><span className="text-xs">◆</span><span className="h-px w-16 bg-datiz-gold/60"></span></div>
        </div>
        {menuPages.length === 0 ? (<p className="mt-16 text-center text-datiz-ivory/70">Our menu is coming soon.</p>) : (<div className="hero-rise hero-d2 mt-12"><MenuBook /></div>)}
      </section>
      <footer className="border-t border-datiz-gold/20 px-6 py-12 text-center">
        <img src="/brand/logo-full.png" alt="DATIZ" className="mx-auto mb-5 h-28 w-auto" />
        <p className="text-sm text-datiz-ivory/60">United Kingdom • Nigeria • Europe • The Americas | Open: 9:00 AM – 6:00 PM</p>
        <p className="mt-1 text-sm text-datiz-gold">+44 7738 884720</p>
        <Socials />
      </footer>
    </main>
  );
}


