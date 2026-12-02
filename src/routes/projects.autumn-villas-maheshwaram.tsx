import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDownToLine,
  ArrowRight,
  Baby,
  BedDouble,
  BriefcaseBusiness,
  Dumbbell,
  Flower2,
  MapPin,
  PartyPopper,
  Waves,
  CheckCircle2,
  TrendingUp,
  Wallet,
} from "lucide-react";
import SlotCounter from "react-slot-counter";
import { useRef } from "react";
import { useInView, AnimatePresence, motion } from "framer-motion";
import { useState, useEffect } from "react";
import { jsonLd, breadcrumbSchema } from "@/lib/seo";

import villaImage from "@/assets/autumn-villa.jpg";
import clubhouseImage from "@/assets/clubhouse.jpg";
import { CtaBand } from "@/components/site-shell";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/projects/autumn-villas-maheshwaram")({
  head: () => ({
    links: [{ rel: "canonical", href: "/projects/autumn-villas-maheshwaram" }],
    scripts: [
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Autumn Villa, Maheshwaram", path: "/projects/autumn-villas-maheshwaram" },
      ]),
      jsonLd({
        "@type": "Residence",
        name: "Autumn Villa, Maheshwaram",
        url: "/projects/autumn-villas-maheshwaram",
        address: { "@type": "PostalAddress", addressRegion: "Telangana", addressCountry: "IN" },
      }),
    ],
    meta: [
      { property: "og:url", content: "/projects/autumn-villas-maheshwaram" },
      { title: "Autumn Villa, Maheshwaram | South Hyderabad Properties" },
      {
        name: "description",
        content:
          "Explore Autumn Villa at Thummalur, Maheshwaram — ORR Exit 14: 3 & 4 BHK duplex villas (267, 300 & 400 Sq. Yards · 3,035–4,305 Sq. Ft.) across 23 acres starting from ₹1.50 Cr*.",
      },
      { property: "og:title", content: "Autumn Villa — Thummalur, Maheshwaram" },
      {
        property: "og:description",
        content: "182 exclusive 3 & 4 BHK duplex villas across 23 acres in South Hyderabad.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AutumnVillasPage,
});

const facts = [
  { big: "23", small: "Acres" },
  { big: "182", small: "Exclusive units" },
  { big: "3 & 4", small: "BHK duplex villas" },
  { big: "30,000+", small: "SFT clubhouse" },
];
const amenities = [
  {
    icon: Waves,
    label: "Swimming pool & changing rooms",
    img: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=600&auto=format&fit=crop",
  },
  { icon: PartyPopper, label: "Party hall", img: "/party-hall.jpg" },
  {
    icon: Dumbbell,
    label: "Badminton & basketball courts",
    img: "https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=600&auto=format&fit=crop",
  },
  { icon: Flower2, label: "Meditation & yoga room", img: "/yoga-room.png" },
  {
    icon: BriefcaseBusiness,
    label: "Work lounges",
    img: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=600&auto=format&fit=crop",
  },
  {
    icon: BedDouble,
    label: "Guest rooms",
    img: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=600&auto=format&fit=crop",
  },
  {
    icon: Baby,
    label: "Children’s play area",
    img: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?q=80&w=600&auto=format&fit=crop",
  },
];

function FactCard({ fact }: { fact: { big: string; small: string } }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  return (
    <div ref={ref}>
      <p className="font-display text-3xl font-extrabold text-[#FC913A] sm:text-4xl flex items-center justify-start">
        <SlotCounter value={isInView ? fact.big : "0"} animateUnchanged={false} />
      </p>
      <p className="mt-1 text-sm text-primary-foreground/70">{fact.small}</p>
    </div>
  );
}

const heroImages = ["/projects/autumn/1.jpg", "/projects/autumn/2.jpg", "/projects/autumn/3.jpg"];

function GallerySlideshow() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl">
      <AnimatePresence initial={false}>
        <motion.img
          key={index}
          src={heroImages[index]}
          alt="Autumn Villa"
          initial={{ x: "100%", opacity: 0.8 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: "-100%", opacity: 0.8 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      </AnimatePresence>
    </div>
  );
}

function AutumnVillasPage() {
  return (
    <>
      <section className="relative min-h-[82svh] overflow-hidden bg-brand-navy">
        <img
          src={villaImage}
          alt="Autumn Villa contemporary duplex home"
          width={1088}
          height={1920}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-linear-to-r from-brand-navy/95 via-brand-navy/70 to-transparent" />
        <div className="page-wrap relative flex min-h-[82svh] items-center py-20">
          <div className="max-w-3xl text-primary-foreground">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-orange">
              <MapPin className="h-4 w-4" />
              Maheshwaram · ORR Exit 14
            </p>
            <h1 className="mt-5 font-display text-5xl font-extrabold leading-[1.03] sm:text-7xl">
              Autumn Villa
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-primary-foreground/75">
              A private world of expansive duplex villas, crafted for the future of South Hyderabad
              living.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="orange" size="lg">
                <Link to="/contact">
                  Enquire now <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="light" size="lg">
                <a href="mailto:southhyderabadproperties@gmail.com?subject=Autumn%20Villas%20Brochure">
                  <ArrowDownToLine /> Request brochure
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-primary py-9 text-primary-foreground">
        <div className="page-wrap grid grid-cols-2 gap-8 lg:grid-cols-4">
          {facts.map((f) => (
            <FactCard key={f.small} fact={f} />
          ))}
        </div>
      </section>
      <section className="pt-20 pb-16 sm:py-32 bg-prestige-cream relative border-y border-prestige-gold/20 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-prestige-gold/5 rounded-l-full blur-3xl mix-blend-multiply opacity-50" />
        <div className="page-wrap grid gap-10 lg:gap-14 lg:grid-cols-[1.05fr_0.95fr] relative z-10">
          <div className="pr-0 lg:pr-8">
            <div className="flex items-center gap-4">
              <span className="h-px w-12 bg-prestige-gold" />
              <p className="font-prestige-body text-[10px] font-bold uppercase tracking-[0.32em] text-prestige-green">
                Future City corridor
              </p>
            </div>
            <h2 className="mt-7 font-prestige text-4xl font-semibold leading-tight text-prestige-deep sm:text-5xl">
              A landmark address with room for every ambition.
            </h2>
            <p className="mt-6 font-prestige-body text-lg font-light leading-8 text-prestige-green">
              Set across 23 acres at Thummalur, Maheshwaram, Autumn brings together 182 exclusive 3
              &amp; 4 BHK duplex villas across 267, 300 &amp; 400 Sq. Yards near ORR Exit 14 and the
              Future City corridor.
            </p>
            <div className="mt-10 grid gap-px overflow-hidden rounded-sm border border-prestige-gold/20 bg-prestige-gold/20 sm:grid-cols-2">
              {[
                ["267 Sq. Yards (The Arbour)", "3,035 – 3,125 Sq.Ft."],
                ["300 Sq. Yards (The Grove)", "3,505 – 3,611 Sq.Ft."],
                ["400 Sq. Yards (The Canopy)", "3,975 – 4,305 Sq.Ft."],
                ["Starting Base Price", "₹1.50 Cr* (₹1.80 Cr All-in)"],
              ].map(([title, value]) => (
                <div
                  className="bg-prestige-cream p-6 text-center sm:text-left transition-colors hover:bg-white"
                  key={title}
                >
                  <p className="font-prestige-body text-[10px] font-bold uppercase tracking-[0.2em] text-prestige-gold">
                    {title}
                  </p>
                  <p className="mt-2 font-prestige text-2xl font-medium text-prestige-deep">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <span className="pointer-events-none absolute -inset-3 hidden border border-prestige-gold/30 lg:block opacity-70" />
            <div className="image-card aspect-[4/3] sm:aspect-[16/10] max-h-[600px] bg-prestige-deep/5 overflow-hidden">
              <GallerySlideshow />
            </div>
          </div>
        </div>
      </section>

      <section className="pt-6 pb-16 sm:py-28 bg-background border-y border-border">
        <div className="page-wrap">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <p className="eyebrow text-brand-orange">Premium Features</p>
            <h2 className="mt-3 font-display text-4xl font-extrabold sm:text-5xl">
              Project Highlights
            </h2>
          </div>

          <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "23 Acres Gated Villa Community",
              "182 Exclusive 3 & 4 BHK Duplex Villas",
              "Plot Sizes: 267, 300 & 400 Sq. Yards",
              "Built-up Area: 3,035 – 4,305 Sq. Ft.",
              "30,000+ Sq. Ft. Clubhouse",
              "28 Indoor & Outdoor Amenities",
              "East & West Facing Villa Plans",
              "Bank Loan Approved (SBI, BOI, LIC HFL)",
            ].map((item, i) => (
              <div key={i} className="ios-liquid-card flex items-start gap-4 rounded-2xl p-6">
                <CheckCircle2 className="h-6 w-6 shrink-0 text-brand-orange" />
                <p className="font-semibold leading-relaxed text-foreground">{item}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 mx-auto max-w-3xl">
            <div className="relative overflow-hidden rounded-2xl bg-brand-navy p-8 sm:p-12 shadow-2xl">
              <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(var(--brand-orange)_1px,transparent_1px),linear-gradient(90deg,var(--brand-orange)_1px,transparent_1px)] [background-size:24px_24px]" />
              <div className="relative grid gap-8 sm:grid-cols-2">
                <div className="text-center sm:text-left">
                  <p className="flex items-center justify-center sm:justify-start gap-2 text-sm font-bold uppercase tracking-widest text-brand-orange">
                    <Wallet className="h-5 w-5" /> Starting Base Price
                  </p>
                  <p className="mt-3 font-display text-4xl font-extrabold text-white sm:text-5xl">
                    ₹1.50 Cr*
                  </p>
                  <p className="mt-2 text-sm text-white/60 font-medium uppercase tracking-wider">
                    All-in ₹1.80 Cr – ₹2.80 Cr
                  </p>
                </div>
                <div className="sm:border-l sm:border-white/10 sm:pl-8 text-center sm:text-left">
                  <p className="flex items-center justify-center sm:justify-start gap-2 text-sm font-bold uppercase tracking-widest text-brand-orange">
                    <TrendingUp className="h-5 w-5" /> Launch Price
                  </p>
                  <p className="mt-3 font-display text-4xl font-extrabold text-white sm:text-5xl">
                    ₹6,999<span className="text-xl text-white/70">/Sq.Ft.</span>
                  </p>
                  <p className="mt-2 text-sm text-white/60 font-medium uppercase tracking-wider">
                    Negotiable
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section-pad bg-brand-navy text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('@/assets/clubhouse.jpg')] opacity-[0.03] mix-blend-overlay bg-cover bg-center" />
        <div className="page-wrap relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <p className="eyebrow text-brand-orange">Everyday, elevated</p>
            <h2 className="mt-4 font-display text-4xl font-extrabold sm:text-5xl lg:text-6xl text-white">
              A 30,000 SFT clubhouse
              <br />
              at the heart of it all.
            </h2>
            <p className="mt-6 text-lg text-primary-foreground/70">
              Experience world-class amenities designed to bring resort-style luxury to your daily
              life.
            </p>
          </div>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {amenities.map(({ icon: Icon, label, img }) => (
              <div
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition-all duration-300 hover:-translate-y-2 hover:bg-white/10 hover:shadow-2xl hover:shadow-brand-orange/20 hover:border-brand-orange/30"
                key={label}
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={img}
                    alt={label}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-6 relative">
                  <div className="absolute -top-8 right-6 inline-flex h-16 w-16 items-center justify-center rounded-xl bg-brand-navy border border-white/10 text-brand-orange shadow-xl transition-colors duration-300 group-hover:bg-brand-orange group-hover:text-brand-navy">
                    <Icon className="h-8 w-8" />
                  </div>
                  <p className="mt-4 font-display text-xl font-bold leading-tight text-white pr-4">
                    {label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
