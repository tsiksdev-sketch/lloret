'use client'

import Link from "next/link";
import {
  Heart, Shield, Users, Sparkles, Award, HandHeart,
  ShoppingBag, Utensils, Home as HomeIcon, Stethoscope, MapPin, Phone, Mail,
  Coffee, ClipboardCheck, Clock, Play, ArrowRight, Star, Quote, Check,
} from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      el.querySelectorAll<HTMLElement>("[data-reveal]").forEach((t) => {
        gsap.from(t, {
          y: 40, opacity: 0, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: t, start: "top 85%", once: true },
        });
      });
      el.querySelectorAll<HTMLElement>("[data-parallax]").forEach((t) => {
        const speed = parseFloat(t.dataset.parallax || "0.2");
        gsap.to(t, {
          yPercent: -speed * 100, ease: "none",
          scrollTrigger: { trigger: t, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);
  return ref;
}

export const services = [
  { icon: Coffee, title: "Companionship", desc: "Warm, meaningful company that eases isolation and lifts spirits." },
  { icon: ShoppingBag, title: "Shopping & Errands", desc: "Help with the weekly shop, prescriptions, and everyday errands." },
  { icon: MapPin, title: "Community Outings", desc: "Support to stay connected — visits, walks, clubs, and appointments." },
  { icon: Utensils, title: "Meal Preparation", desc: "Nutritious, home-cooked meals prepared to personal preference." },
  { icon: ClipboardCheck, title: "Welfare Checks", desc: "Reassuring check-in visits for peace of mind, day or evening." },
  { icon: HomeIcon, title: "Domestic Support", desc: "A helping hand with light housework so the home feels its best." },
  { icon: Stethoscope, title: "Appointment Escorts", desc: "Accompanied travel to hospital, GP, and clinic appointments." },
  { icon: Clock, title: "Respite & Sitting", desc: "Trusted cover so family carers can rest and recharge." },
];

export const values = [
  { icon: Heart, label: "Compassion", desc: "Kindness in every visit and every conversation." },
  { icon: HandHeart, label: "Respect", desc: "Honouring choice, culture, and personal history." },
  { icon: Shield, label: "Dignity", desc: "Care delivered with grace and discretion." },
  { icon: Users, label: "Independence", desc: "Support that empowers, never overtakes." },
  { icon: Award, label: "Integrity", desc: "Doing the right thing, especially when unseen." },
  { icon: Sparkles, label: "Excellence", desc: "A relentless commitment to quality outcomes." },
];

export const experience = [
  "Residential Care Homes",
  "Nursing Homes",
  "Domiciliary & Community Support",
  "Learning Disabilities Services",
  "Complex Needs Support",
  "Supported Living Services",
  "Children's & Adult Services",
  "Health & Social Care Management",
  "Service Development & Quality Assurance",
  "Staff Leadership, Training & Supervision",
];

export const reasons = [
  "Compassionate and reliable support",
  "Promoting independence and dignity",
  "Flexible, personalised care to suit your needs",
  "Experienced and trusted management",
  "Respect, kindness and professionalism at the heart of everything we do",
];

/* -------------------- Decorative leaves (from contact flyer) -------------------- */
export function LeafDecor({ side = "right" }: { side?: "left" | "right" }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 200 260"
      className={`pointer-events-none absolute top-6 ${side === "right" ? "right-0" : "left-0 -scale-x-100"} h-64 w-auto opacity-25 text-secondary`}
      fill="currentColor"
    >
      <path d="M120 20c40 20 60 70 40 130-15 44-60 70-100 80 10-40 20-70 50-110 12-16 6-30-10-38 12-16 20-40 20-62z" opacity=".55" />
      <path d="M60 60c8 30 34 46 60 50-10 22-40 30-64 22-8-24-6-52 4-72z" opacity=".7" />
      <path d="M140 130c-20 30-46 40-70 46 6-24 22-46 46-56 12-4 20-2 24 10z" />
    </svg>
  );
}


/* -------------------- PAGE HEADER -------------------- */
export function PageHeader({ eyebrow, title, lede }: { eyebrow: string; title: React.ReactNode; lede?: string }) {
  return (
    <section className="relative overflow-hidden pt-16 md:pt-24 pb-10 md:pb-16">
      <div aria-hidden className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute -top-24 -left-24 h-95 w-95 bg-secondary/25 blur-3xl animate-blob" />
        <div className="absolute top-10 right-[-120px ] h-[420px] w-[420px] bg-primary/15 blur-3xl animate-blob" style={{ animationDelay: "-6s" }} />
      </div>
      <LeafDecor />
      <div className="mx-auto max-w-5xl px-6 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-secondary font-semibold">{eyebrow}</p>
        <div className="mx-auto mt-4 flex items-center justify-center gap-3 text-secondary/60">
          <span className="h-px w-16 bg-secondary/40" />
          <Heart className="h-4 w-4" />
          <span className="h-px w-16 bg-secondary/40" />
        </div>
        <h1 className="mt-4 font-display text-5xl md:text-7xl font-medium text-primary leading-[1.05]">{title}</h1>
        {lede ? <p className="mx-auto mt-6 max-w-2xl text-lg text-foreground/70 leading-relaxed">{lede}</p> : null}
      </div>
    </section>
  );
}

/* -------------------- ABOUT -------------------- */
export function AboutBlock() {
  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-[1fr_1.1fr] gap-16 items-center">
        <div className="relative" data-reveal>
          <div className="relative rounded-[2rem] overflow-hidden ring-1 ring-primary/10 shadow-[var(--shadow-soft)] aspect-[4/5]">
            <img data-parallax="0.15" src={'/'} alt="Caregiver walking with an elderly woman in a garden" loading="lazy" className="absolute inset-0 h-[130%] w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-primary/10 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-primary-foreground">
              <div className="font-display text-3xl md:text-4xl leading-tight">Independence, together.</div>
              <div className="text-sm mt-2 text-primary-foreground/80">Support that keeps people connected to their world.</div>
            </div>
          </div>
          <div className="hidden md:block absolute -bottom-8 -right-8 h-40 w-40 rounded-3xl overflow-hidden ring-4 ring-background shadow-[var(--shadow-card)] rotate-3">
            <img src={'/'} alt="" loading="lazy" className="h-full w-full object-cover" />
          </div>
        </div>
        <div data-reveal>
          <p className="text-xs uppercase tracking-[0.25em] text-secondary font-semibold">About us</p>
          <h2 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-display font-medium text-primary leading-tight">
            Serving with compassion, <em className="text-secondary not-italic">every day.</em>
          </h2>
          <p className="mt-6 text-foreground/75 leading-relaxed text-lg">
            At Lloret Care Ltd, we are dedicated to providing compassionate, person-centred community support that promotes independence, dignity, and wellbeing. Every individual is unique, which is why our support is tailored to meet personal needs, preferences, and goals.
          </p>
          <ul className="mt-8 space-y-3">
            {reasons.map((r) => (
              <li key={r} className="flex gap-3 items-start rounded-2xl bg-card/60 backdrop-blur ring-1 ring-border p-4 hover:ring-secondary/50 hover:-translate-y-0.5 transition">
                <span className="mt-0.5 h-6 w-6 shrink-0 rounded-full bg-secondary/20 flex items-center justify-center">
                  <Check className="h-3.5 w-3.5 text-secondary" strokeWidth={3} />
                </span>
                <span className="text-foreground/80">{r}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* -------------------- SERVICES GRID -------------------- */
export function ServicesGrid({ subtle = false }: { subtle?: boolean }) {
  return (
    <section className={`py-16 md:py-24 ${subtle ? "" : "bg-[color-mix(in_oklab,var(--accent)_35%,var(--background))]"}`}>
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl" data-reveal>
          <p className="text-xs uppercase tracking-[0.25em] text-secondary font-semibold">What we offer</p>
          <h2 className="mt-4 text-4xl md:text-5xl font-display font-medium text-primary leading-tight">
            Community-based support, tailored to you.
          </h2>
          <p className="mt-5 text-foreground/70 text-lg">
            We currently provide non-regulated community support services designed around each person's routine, preferences, and goals.
          </p>
        </div>
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map(({ icon: Icon, title, desc }) => (
            <div key={title} data-reveal className="group rounded-2xl bg-card p-6 ring-1 ring-border hover:ring-secondary/50 hover:-translate-y-1 transition-all duration-300 shadow-[var(--shadow-card)]">
              <div className="h-12 w-12 rounded-xl bg-secondary/15 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-secondary-foreground transition-colors">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-display font-semibold text-primary">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------- GALLERY -------------------- */
export function Gallery() {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden bg-primary text-primary-foreground">
      <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-secondary/25 blur-3xl" />
      <div className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-secondary/15 blur-3xl" />
      <div className="mx-auto max-w-7xl px-6 relative">
        <div className="max-w-3xl" data-reveal>
          <p className="text-xs uppercase tracking-[0.25em] text-secondary font-semibold">Moments of care</p>
          <h2 className="mt-4 font-display text-4xl md:text-6xl font-medium leading-[1.05]">
            The small things <em className="text-secondary not-italic">that mean everything.</em>
          </h2>
        </div>
        <div className="mt-16 grid grid-cols-12 gap-4 md:gap-6">
          <div data-reveal className="col-span-12 md:col-span-7 rounded-[2rem] overflow-hidden aspect-[16/10] relative group">
            <img data-parallax="0.12" src='/' alt="Preparing a meal together" loading="lazy" className="absolute inset-0 h-[125%] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
            <div className="absolute bottom-6 left-6">
              <div className="text-xs uppercase tracking-widest opacity-80">Nourishment</div>
              <div className="font-display text-3xl">Meals made with care.</div>
            </div>
          </div>
          <div data-reveal className="col-span-6 md:col-span-5 rounded-[2rem] overflow-hidden aspect-square relative group">
            <img data-parallax="0.1" src='/'  alt="Hands held together" loading="lazy" className="absolute inset-0 h-[125%] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/70 to-transparent" />
            <div className="absolute bottom-6 left-6">
              <div className="text-xs uppercase tracking-widest opacity-80">Presence</div>
              <div className="font-display text-2xl">A hand to hold.</div>
            </div>
          </div>
          <div data-reveal className="col-span-6 md:col-span-4 rounded-[2rem] overflow-hidden aspect-square relative group">
            <img data-parallax="0.08" src='/' alt="Walking outside" loading="lazy" className="absolute inset-0 h-[125%] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/70 to-transparent" />
            <div className="absolute bottom-5 left-5">
              <div className="text-xs uppercase tracking-widest opacity-80">Outings</div>
              <div className="font-display text-2xl">Fresh air, together.</div>
            </div>
          </div>
          <div data-reveal className="col-span-12 md:col-span-8 rounded-[2rem] overflow-hidden aspect-[16/9] relative group">
            <img data-parallax="0.14" src='/' alt="Tea and flowers" loading="lazy" className="absolute inset-0 h-[125%] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/20 to-transparent" />
            <div className="absolute bottom-8 left-8 max-w-md">
              <div className="text-xs uppercase tracking-widest opacity-80">Everyday warmth</div>
              <div className="font-display text-3xl md:text-4xl">Tea, talk, and time well spent.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------- LEADERSHIP -------------------- */
export function Leadership() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-[1fr_1.2fr] gap-16 items-start">
        <div className="lg:sticky lg:top-28" data-reveal>
          <p className="text-xs uppercase tracking-[0.25em] text-secondary font-semibold">Experienced leadership</p>
          <h2 className="mt-4 text-4xl md:text-5xl font-display font-medium text-primary leading-tight">
            Over 15 years shaping quality care.
          </h2>
          <p className="mt-6 text-foreground/75 leading-relaxed text-lg">
            Lloret Care Ltd is led by a Director with more than a decade and a half of experience across Health and Social Care — from residential and nursing homes to supported living and complex needs services.
          </p>
          <p className="mt-4 text-foreground/70 leading-relaxed">
            This wealth of experience gives Lloret Care a strong foundation of professionalism, compassion, and a genuine commitment to positive outcomes for the people we support.
          </p>
        </div>
        <div data-reveal className="rounded-3xl bg-primary text-primary-foreground p-8 md:p-10 shadow-[var(--shadow-soft)] relative overflow-hidden">
          <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-secondary/25 blur-3xl" />
          <h3 className="text-sm uppercase tracking-[0.2em] text-primary-foreground/70 font-medium">Areas of expertise</h3>
          <ul className="mt-8 grid sm:grid-cols-2 gap-x-6 gap-y-4 relative">
            {experience.map((item) => (
              <li key={item} className="flex gap-3 items-start border-b border-primary-foreground/10 pb-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" />
                <span className="text-primary-foreground/90 text-sm">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* -------------------- VALUES -------------------- */
export function Values() {
  return (
    <section className="py-16 md:py-24 bg-[color-mix(in_oklab,var(--accent)_35%,var(--background))]">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-secondary font-semibold">Our values</p>
        <h2 className="mt-4 text-4xl md:text-5xl font-display font-medium text-primary">
          The principles guiding our care.
        </h2>
        <div className="mt-14 grid grid-cols-2 md:grid-cols-3 gap-5 text-left">
          {values.map(({ icon: Icon, label, desc }) => (
            <div key={label} data-reveal className="rounded-2xl bg-card p-6 ring-1 ring-border hover:ring-secondary/60 hover:-translate-y-1 transition">
              <div className="h-12 w-12 rounded-full bg-secondary/15 flex items-center justify-center text-secondary">
                <Icon className="h-5 w-5" />
              </div>
              <div className="mt-4 font-display text-xl font-semibold text-primary">{label}</div>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------- TESTIMONIALS -------------------- */
export function Testimonials() {
  const items = [
    { quote: "The team treated my mum with such warmth and patience. It's like having family close by.", name: "Sarah H.", role: "Daughter of a client" },
    { quote: "Reliable, kind and professional. They understand what dignity really means.", name: "James P.", role: "Family carer" },
    { quote: "From the very first visit, I felt listened to. My routine matters to them.", name: "Margaret W.", role: "Client, Biggleswade" },
  ];
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-end justify-between flex-wrap gap-6" data-reveal>
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-[0.25em] text-secondary font-semibold">Kind words</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-medium text-primary leading-tight">
              Trusted by families across Bedfordshire.
            </h2>
          </div>
          <div className="flex items-center gap-2 text-secondary">
            {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}
            <span className="text-primary font-medium ml-2">5.0 rated care</span>
          </div>
        </div>
        <div className="mt-14 grid md:grid-cols-3 gap-5">
          {items.map((t, i) => (
            <figure key={t.name} data-reveal className="relative rounded-3xl bg-card ring-1 ring-border p-8 shadow-[var(--shadow-card)] hover:-translate-y-1 transition">
              <Quote className="h-8 w-8 text-secondary/50" />
              <blockquote className="mt-4 font-display text-xl text-primary leading-snug">"{t.quote}"</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-secondary to-primary text-primary-foreground grid place-items-center font-semibold">{t.name[0]}</div>
                <div>
                  <div className="font-medium text-primary text-sm">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </figcaption>
              <div className="absolute -top-3 -right-3 h-6 w-6 rounded-full bg-secondary" style={{ opacity: 0.15 + i * 0.1 }} />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------- CTA -------------------- */
export function CtaBand() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="rounded-[2rem] bg-gradient-to-br from-primary to-[color-mix(in_oklab,var(--primary)_75%,black)] text-primary-foreground p-10 md:p-14 relative overflow-hidden shadow-[var(--shadow-soft)]">
          <div className="absolute -top-24 -right-16 h-72 w-72 rounded-full bg-secondary/30 blur-3xl" />
          <div className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-secondary/20 blur-3xl" />
          <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-secondary font-semibold">Get in touch</p>
              <h3 className="mt-3 font-display text-3xl md:text-4xl leading-tight max-w-lg">
                Let's talk about the care you or your loved one need.
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-secondary text-secondary-foreground px-6 py-3 font-medium hover:brightness-110 transition">
                Contact us <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="tel:07379905269" className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 ring-1 ring-primary-foreground/20 px-6 py-3 font-medium hover:bg-primary-foreground/15 transition">
                <Phone className="h-4 w-4" /> 07379 905269
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

