import { ShoppingBag, ChevronRight, ArrowRight, Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";

// Real images from user
const LOGO_IMG = "/manus-storage/logo_white_cropped_2ad9d108.png";
const LOGO_COLOR_IMG = "/manus-storage/logo_color_cropped_b6301050.png";
const BAGS_IMG = "/manus-storage/pasted_file_eV3bK0_image_4ca25dca.png";
const LOGO_TILES_IMG = "/manus-storage/pasted_file_kozvT2_image_c04b2d44.png";
const STOREFRONT_IMG = "/manus-storage/pasted_file_5c5v4h_image_eed0965b.png";
const CHEF_IMG = "/manus-storage/pasted_file_l1qpJw_image_6302b4b6.png";
const FOOD_PLATTER_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663410551177/dbThH4FPiMRAgSJuBfyDY9/tregusto-food-platter-TUDCx8h5dyPD8vbzdAnkMC.webp";
const HALAL_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663410551177/dbThH4FPiMRAgSJuBfyDY9/halal-logo-nzDVvcrwSNbrcMatkghFhk.webp";

/* ============ SCROLL REVEAL HOOK ============ */
function useScrollReveal(options?: { threshold?: number; rootMargin?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("revealed");
          observer.unobserve(el);
        }
      },
      {
        threshold: options?.threshold ?? 0.15,
        rootMargin: options?.rootMargin ?? "0px 0px -40px 0px",
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return ref;
}

/* ============ SCROLL REVEAL WRAPPER ============ */
function RevealSection({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useScrollReveal();

  return (
    <div
      ref={ref}
      className={`scroll-reveal ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function RevealItem({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useScrollReveal({ threshold: 0.1 });

  return (
    <div
      ref={ref}
      className={`scroll-reveal ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-white">
      <Navbar />
      <HeroSection />
      <ProduitsSection />
      <UniversSection />
      <AvisSection />
      <EmporterSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

/* ============ NAVBAR ============ */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#4A0E0E]/97 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1300px] mx-auto px-6 lg:px-10 flex items-center justify-between h-[64px] lg:h-[70px]">
        <a href="/" className="flex-shrink-0">
          <img
            src={LOGO_IMG}
            alt="Tregusto"
            className="h-[36px] lg:h-[44px] w-auto object-contain"
          />
        </a>

        <div className="hidden lg:flex items-center gap-7">
          {["Notre Histoire", "Menu", "Nos Produits", "Engagements", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s/g, '-')}`}
              className={`text-[13px] font-medium transition-colors font-[Montserrat] uppercase tracking-wide ${
                scrolled
                  ? "text-white/80 hover:text-white"
                  : "text-white/90 hover:text-white"
              }`}
            >
              {item}
            </a>
          ))}
        </div>

        <a
          href="#commander"
          className={`hidden lg:flex items-center gap-2 px-5 py-2.5 rounded-sm text-[12px] font-bold font-[Montserrat] uppercase tracking-wider transition-all duration-300 ${
            scrolled
              ? "bg-[#7D1A1A] text-white hover:bg-[#5c1313]"
              : "bg-white/15 backdrop-blur-sm text-white border border-white/30 hover:bg-white/25"
          }`}
        >
          Commander
          <ShoppingBag size={14} />
        </a>

        <button className={`lg:hidden p-2 transition-colors ${
          scrolled ? "text-white" : "text-white"
        }`}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </nav>
  );
}

const HERO_IMG = "/manus-storage/81043380-5AEB-454D-88DF-3F752AA0BC09_062e9ce3.png";

/* ============ HERO ============ */
function HeroSection() {
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <section className="relative flex items-center bg-[#1a0505]">
      {/* Full-width background image - fade in on load */}
      <img
        src={HERO_IMG}
        alt="Produits Tregusto - Panuzzo, Arancini, Maritozzo et boissons italiennes"
        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
        style={{ opacity: imgLoaded ? 1 : 0 }}
        onLoad={() => setImgLoaded(true)}
      />
      {/* Gradient overlay - dark on left for text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#1a0505]/90 via-[#1a0505]/70 to-[#1a0505]/20 lg:from-[#1a0505]/90 lg:via-[#1a0505]/65 lg:to-transparent"></div>

      {/* Content */}
      <div className="relative z-10 max-w-[1300px] mx-auto px-6 lg:px-10 w-full pt-24 pb-8 lg:pt-28 lg:pb-20 flex flex-col justify-between min-h-[560px] lg:min-h-[620px]">
        <div className="flex-1 flex items-center">
        <div className="max-w-[520px] text-left">
          <h1 className="font-['Bebas_Neue'] text-white text-[44px] sm:text-[54px] lg:text-[68px] xl:text-[76px] font-normal uppercase leading-[0.88] tracking-tight hero-title-animate">
            LE PANUZZO<br />
            LE NÔTRE<br />
            CELUI FAIT AVEC<br />
            LE CŒUR
          </h1>
          <p className="text-white font-[Montserrat] text-[11px] lg:text-[13px] font-bold uppercase tracking-[0.2em] mt-6 lg:mt-7 hero-subtitle-animate">
            DE L'ITALIEN DU VRAI, 100% HALLAL
          </p>
          <div className="flex gap-0 mt-3 hero-subtitle-animate">
            <div className="w-7 lg:w-8 h-[4px] lg:h-[5px] bg-[#008C45]"></div>
            <div className="w-7 lg:w-8 h-[4px] lg:h-[5px] bg-white"></div>
            <div className="w-7 lg:w-8 h-[4px] lg:h-[5px] bg-[#CD212A]"></div>
          </div>
        </div>
        </div>
        <div className="max-w-[520px]">
          <div className="flex flex-col sm:flex-row gap-2.5 hero-cta-animate">
            <a
              href="#commander"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap bg-[#7D1A1A]/80 backdrop-blur-md border border-white/10 text-white px-4 py-2.5 text-[10px] font-bold font-[Montserrat] uppercase tracking-wider hover:bg-[#7D1A1A] transition-all duration-200 rounded-lg shadow-lg"
            >
              Commander Maintenant
              <ShoppingBag size={12} />
            </a>
            <a
              href="#menu"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap bg-white/10 backdrop-blur-md border border-white/25 text-white px-4 py-2.5 text-[10px] font-bold font-[Montserrat] uppercase tracking-wider hover:bg-white/20 transition-all duration-200 rounded-lg shadow-lg"
            >
              Découvrir le Menu
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ NOS PRODUITS ============ */
function ProduitsSection() {
  const produits = [
    {
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663410551177/dbThH4FPiMRAgSJuBfyDY9/panuzzo-BUJmYDxopHDwZiKZ2JFa9J.webp",
      title: "PANUZZO",
      description: "Pain moelleux croustillant, garnitures généreuses à la charcuterie italienne.",
    },
    {
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663410551177/dbThH4FPiMRAgSJuBfyDY9/arancini-hhfv2AJzZhEqUnzryvZUEb.webp",
      title: "ARANCINI",
      description: "Boulettes de riz farcies, mozzarella fondante, panées et frites.",
    },
    {
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663410551177/dbThH4FPiMRAgSJuBfyDY9/maritozzo-Z6AgpyPbKrU5jHZUTqX9qh.webp",
      title: "MARITOZZO",
      description: "Brioche italienne et crème légère à la vanille.",
    },
    {
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663410551177/dbThH4FPiMRAgSJuBfyDY9/boissons-italiennes-MmLZdRwSZms7RteDxg4h2S.webp",
      title: "BOISSONS ITALIENNES",
      description: "Sélection de boissons italiennes authentiques et rafraîchissantes.",
    },
  ];

  return (
    <section className="bg-[#F8F5F1] py-6 lg:py-10">
      <div className="max-w-[1100px] mx-auto px-6 lg:px-10">
        {/* Header */}
        <RevealSection>
          <div className="text-center mb-3 lg:mb-4">
            <span className="font-[Montserrat] text-[#7D1A1A] text-[9px] lg:text-[11px] font-bold uppercase tracking-[0.3em] mb-2 inline-block">
              Nos Produits
            </span>
            <h2 className="font-['Bebas_Neue'] text-[#1a1a1a] text-[28px] sm:text-[34px] lg:text-[44px] font-normal uppercase leading-[0.95]">
              L'ITALIE DANS CHAQUE BOUCHÉE.
            </h2>
          </div>
        </RevealSection>

        {/* Desktop: Grid 4 columns */}
        <div className="hidden md:grid grid-cols-4 gap-6 lg:gap-8">
          {produits.map((produit, index) => (
            <RevealItem key={index} delay={index * 100}>
              <div className="text-center">
                <div className="mb-3 lg:mb-4 relative">
                  <img
                    src={produit.image}
                    alt={produit.title}
                    className="w-[120px] h-[120px] lg:w-[160px] lg:h-[160px] object-contain mx-auto drop-shadow-[0_8px_12px_rgba(0,0,0,0.12)]"
                  />
                </div>
                <h3 className="font-[Montserrat] font-bold text-[10px] lg:text-[12px] uppercase tracking-[0.05em] text-[#1a1a1a] mb-1 lg:mb-2">
                  {produit.title}
                </h3>
                <p className="font-[Montserrat] text-[10px] lg:text-[11px] text-[#777] leading-[1.5]">
                  {produit.description}
                </p>
              </div>
            </RevealItem>
          ))}
        </div>

        {/* Mobile: Horizontal scroll carousel */}
        <div className="md:hidden overflow-x-auto scrollbar-hide -mx-6 px-6">
          <div className="flex gap-5 w-max">
            {produits.map((produit, index) => (
              <div key={index} className="text-center w-[160px] flex-shrink-0">
                <div className="mb-3 relative">
                  <img
                    src={produit.image}
                    alt={produit.title}
                    className="w-[120px] h-[120px] object-contain mx-auto drop-shadow-[0_8px_12px_rgba(0,0,0,0.12)]"
                  />
                </div>
                <h3 className="font-[Montserrat] font-bold text-[10px] uppercase tracking-[0.05em] text-[#1a1a1a] mb-1">
                  {produit.title}
                </h3>
                <p className="font-[Montserrat] text-[9px] text-[#777] leading-[1.5]">
                  {produit.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Button */}
        <RevealSection delay={300}>
          <div className="text-center mt-6 lg:mt-8">
            <a
              href="#menu"
              className="inline-flex items-center gap-2 border-2 border-[#7D1A1A] text-[#7D1A1A] px-5 py-2.5 text-[10px] lg:text-[11px] font-bold font-[Montserrat] uppercase tracking-wider hover:bg-[#7D1A1A] hover:text-white transition-all duration-200 rounded-sm"
            >
              Voir le Menu
              <ChevronRight size={13} />
            </a>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}

/* ============ AVIS CLIENTS ============ */
function AvisSection() {
  const avis = [
    {
      name: "Sarah M.",
      rating: 5,
      text: "Le meilleur panuzzo que j'ai mangé en France ! On se croirait vraiment en Italie. Les produits sont frais et le pain est incroyable.",
      date: "Il y a 2 semaines",
    },
    {
      name: "Karim B.",
      rating: 5,
      text: "Les arancini sont une tuerie. Croustillants dehors, fondants dedans. Et le service est top, toujours avec le sourire.",
      date: "Il y a 1 mois",
    },
    {
      name: "Julie D.",
      rating: 5,
      text: "J'ai découvert le maritozzo ici et c'est devenu mon péché mignon. La crème est légère et la brioche parfaite. Je recommande !",
      date: "Il y a 3 semaines",
    },
  ];

  return (
    <section className="bg-white py-8 lg:py-12 pb-4 lg:pb-6">
      <div className="max-w-[1100px] mx-auto px-6 lg:px-10">
        {/* Header */}
        <RevealSection>
          <div className="text-center mb-8 lg:mb-10">
            <span className="font-[Montserrat] text-[#7D1A1A] text-[9px] lg:text-[11px] font-bold uppercase tracking-[0.3em] mb-2 inline-block">
              Avis Clients
            </span>
            <h2 className="font-['Bebas_Neue'] text-[#1a1a1a] text-[28px] sm:text-[34px] lg:text-[44px] font-normal uppercase leading-[0.95]">
              CE QU'ILS EN DISENT.
            </h2>
          </div>
        </RevealSection>

        {/* Desktop: Grid */}
        <div className="hidden md:grid grid-cols-3 gap-6">
          {avis.map((item, index) => (
            <RevealItem key={index} delay={index * 120}>
              <div className="bg-[#F8F5F1] rounded-md p-6 flex flex-col h-full">
                <div className="flex gap-0.5 mb-3">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} size={14} className="fill-[#D4A853] text-[#D4A853]" />
                  ))}
                </div>
                <p className="font-[Montserrat] text-[12px] lg:text-[13px] text-[#444] leading-[1.7] flex-1">
                  "{item.text}"
                </p>
                <div className="mt-4 pt-3 border-t border-gray-200">
                  <span className="font-[Montserrat] font-bold text-[11px] text-[#1a1a1a]">{item.name}</span>
                  <span className="font-[Montserrat] text-[10px] text-[#999] ml-2">{item.date}</span>
                </div>
              </div>
            </RevealItem>
          ))}
        </div>

        {/* Mobile: Horizontal scroll */}
        <div className="md:hidden overflow-x-auto scrollbar-hide -mx-6 px-6">
          <div className="flex gap-4 w-max">
            {avis.map((item, index) => (
              <div key={index} className="bg-[#F8F5F1] rounded-md p-5 w-[280px] flex-shrink-0 flex flex-col">
                <div className="flex gap-0.5 mb-3">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} size={13} className="fill-[#D4A853] text-[#D4A853]" />
                  ))}
                </div>
                <p className="font-[Montserrat] text-[11px] text-[#444] leading-[1.7] flex-1">
                  "{item.text}"
                </p>
                <div className="mt-3 pt-3 border-t border-gray-200">
                  <span className="font-[Montserrat] font-bold text-[10px] text-[#1a1a1a]">{item.name}</span>
                  <span className="font-[Montserrat] text-[9px] text-[#999] ml-2">{item.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ NOTRE UNIVERS ============ */
function UniversSection() {
  return (
    <section id="univers" className="relative overflow-hidden">
      <div className="relative w-full min-h-[350px] lg:min-h-[420px] flex items-center">
        {/* Background image - the panoramic chef image with Grazie text already included */}
        <img
          src="/manus-storage/48E1675E-5820-48A2-8B0B-9E4B6719C788_6bd0455b.png"
          alt="Chef Marco - Notre Histoire Tregusto"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Gradient overlay on left side for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#2a0808]/85 via-[#2a0808]/60 to-transparent"></div>

        {/* Content - left side text */}
        <div className="relative z-10 max-w-[1200px] mx-auto px-6 lg:px-10 py-14 lg:py-20 w-full">
          <RevealSection>
            <div className="max-w-[420px]">
              <span className="font-[Montserrat] text-[#e8a0a0] text-[8px] sm:text-[9px] lg:text-[10px] font-bold uppercase tracking-[0.2em] lg:tracking-[0.3em] mb-1 lg:mb-2 inline-block">
                Notre Histoire
              </span>
              <h2 className="font-['Bebas_Neue'] text-white text-[24px] sm:text-[30px] lg:text-[40px] xl:text-[48px] font-normal uppercase leading-[0.92] mt-1 lg:mt-2">
                N&Eacute; AU MAROC,<br />
                GRANDI EN ITALIE,<br />
                INSTALL&Eacute; EN FRANCE.
              </h2>
              <p className="font-[Montserrat] text-white text-[12px] mt-4 leading-[1.7] max-w-[260px]">
                Né au Maroc, grandi en Italie. Il a ramené avec lui ce qu'il avait de plus précieux : le goût de là-bas.
              </p>
              <div className="mt-7">
                <a
                  href="#histoire"
                  className="inline-flex items-center gap-2 bg-transparent border-2 border-white text-white px-6 py-3 text-[11px] font-bold font-[Montserrat] uppercase tracking-wider hover:bg-white hover:text-[#4A0E0E] transition-all duration-200 rounded-sm"
                >
                  Lire Mon Histoire
                </a>
              </div>
            </div>
          </RevealSection>
        </div>
      </div>
    </section>
  );
}

/* ============ EMPORTER ============ */
function EmporterSection() {
  return (
    <section className="bg-[#F8F5F1] py-5 lg:py-8">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        <RevealSection>
          <div className="flex items-center gap-3 lg:gap-8">
            {/* Left - Content */}
            <div className="flex-1">
              <span className="font-[Montserrat] text-[#7D1A1A] text-[8px] sm:text-[9px] lg:text-[10px] font-bold uppercase tracking-[0.2em] lg:tracking-[0.3em] mb-1 lg:mb-2 inline-block">
                Livraison &amp; Click and Collect
              </span>
              <h2 className="font-['Bebas_Neue'] text-[#1a1a1a] text-[24px] sm:text-[30px] lg:text-[40px] xl:text-[48px] font-normal uppercase leading-[0.92] mt-1 lg:mt-2">
                ENVIE D'ITALIE ?<br />COMMANDEZ EN LIGNE.
              </h2>
              <div className="mt-4 lg:mt-5">
                <a
                  href="#commander"
                  className="inline-flex items-center gap-2 border-2 border-[#7D1A1A] text-[#7D1A1A] px-4 py-2 lg:px-5 lg:py-2.5 text-[9px] lg:text-[10px] font-bold font-[Montserrat] uppercase tracking-wider hover:bg-[#7D1A1A] hover:text-white transition-all duration-200 rounded-sm"
                >
                  Commander Maintenant
                  <ShoppingBag size={11} />
                </a>
              </div>
            </div>

            {/* Right - Bags Image */}
            <div className="relative shrink-0">
              <img
                src={BAGS_IMG}
                alt="Sacs Tregusto"
                className="w-[140px] sm:w-[180px] md:w-[240px] lg:w-[350px]"
              />
              {/* Subtle ground shadow */}
              <div className="absolute bottom-[2px] left-1/2 -translate-x-1/2 w-[50%] h-[6px] bg-black/10 rounded-[50%] blur-sm"></div>
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}

/* ============ CONTACT / NEWSLETTER ============ */
function ContactSection() {
  return (
    <section id="contact" className="bg-[#4A0E0E] py-8 lg:py-10">
      <div className="max-w-[1100px] mx-auto px-6 lg:px-10">
        <RevealSection>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            {/* Newsletter */}
            <div>
              <h3 className="font-[Montserrat] text-white text-[11px] font-bold uppercase tracking-[0.15em] mb-1.5">
                Restons en Contact
              </h3>
              <p className="font-[Montserrat] text-white/60 text-[10px] mb-3 leading-relaxed">
                Recevez nos offres exclusives et surprises italiennes.
              </p>
              <div className="flex max-w-[320px]">
                <input
                  type="email"
                  placeholder="Votre adresse email"
                  className="flex-1 bg-white/10 border border-white/20 text-white placeholder-white/40 px-3 py-2 text-[11px] font-[Montserrat] focus:outline-none focus:border-white/50 rounded-none"
                />
                <button className="bg-white text-[#7D1A1A] px-3 py-2 hover:bg-white/90 transition-colors flex-shrink-0">
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>

            {/* Social */}
            <div>
              <h3 className="font-[Montserrat] text-white text-[11px] font-bold uppercase tracking-[0.15em] mb-3">
                Suivez-nous
              </h3>
              <div className="flex gap-3">
                <a href="#" className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/25 transition-colors">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                </a>
                <a href="#" className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/25 transition-colors">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.88 2.89 2.89 0 01-2.88-2.88 2.89 2.89 0 012.88-2.88c.28 0 .56.04.82.11V9.4a6.33 6.33 0 00-.82-.05A6.34 6.34 0 003.15 15.7a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V9.42a8.16 8.16 0 004.76 1.52v-3.4a4.85 4.85 0 01-1-.85z" />
                  </svg>
                </a>
                <a href="#" className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/25 transition-colors">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}

/* ============ FOOTER ============ */
function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-white">

      {/* Main footer content */}
      <div className="max-w-[1100px] mx-auto px-6 lg:px-10 py-8 lg:py-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10">
          {/* Logo + Tagline */}
          <div>
            <img src={LOGO_IMG} alt="Tregusto" className="h-[36px] w-auto mb-3" />
            <p className="font-[Montserrat] text-white/40 text-[10px] leading-relaxed">
              Italian Street Food<br />Authentique. Fait Maison.
            </p>
          </div>

          {/* Infos Pratiques */}
          <div>
            <h4 className="font-[Montserrat] text-white text-[10px] font-bold uppercase tracking-[0.15em] mb-3">
              Infos Pratiques
            </h4>
            <ul className="space-y-1">
              <li className="font-[Montserrat] text-white/50 text-[11px]">16 bis - 14 Av. de la République</li>
              <li className="font-[Montserrat] text-white/50 text-[11px]">93000 Bobigny</li>
              <li className="font-[Montserrat] text-white/50 text-[11px] pt-1.5">
                <a href="tel:0752094848" className="hover:text-white transition-colors">07 52 09 48 48</a>
              </li>
              <li className="font-[Montserrat] text-white/50 text-[11px] pt-1.5">Tous les jours</li>
              <li className="font-[Montserrat] text-white/50 text-[11px]">11h30 - 23h00</li>
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-[Montserrat] text-white text-[10px] font-bold uppercase tracking-[0.15em] mb-3">
              Navigation
            </h4>
            <ul className="space-y-1.5">
              {["Notre Histoire", "Nos Produits", "Avis Clients", "Contact"].map((item) => (
                <li key={item}>
                  <a href="#" className="font-[Montserrat] text-white/50 text-[11px] hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Commander */}
          <div>
            <h4 className="font-[Montserrat] text-white text-[10px] font-bold uppercase tracking-[0.15em] mb-3">
              Commander
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="inline-block font-[Montserrat] text-white/60 text-[10px] border border-white/25 px-3 py-1.5 hover:text-white hover:border-white/60 transition-colors">
                  Uber Eats
                </a>
              </li>
              <li>
                <a href="#" className="inline-block font-[Montserrat] text-white/60 text-[10px] border border-white/25 px-3 py-1.5 hover:text-white hover:border-white/60 transition-colors">
                  Deliveroo
                </a>
              </li>
              <li>
                <a href="#" className="inline-block font-[Montserrat] text-white/60 text-[10px] border border-white/25 px-3 py-1.5 hover:text-white hover:border-white/60 transition-colors">
                  Click & Collect
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 mt-8 pt-4 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="font-[Montserrat] text-white/30 text-[10px]">
            © 2024 Tregusto – Italian Street Food
          </p>
          <div className="flex gap-3">
            <a href="#" className="font-[Montserrat] text-white/30 text-[10px] hover:text-white/60 transition-colors">
              Mentions légales
            </a>
            <span className="text-white/20 text-[10px]">|</span>
            <a href="#" className="font-[Montserrat] text-white/30 text-[10px] hover:text-white/60 transition-colors">
              Politique de confidentialité
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
