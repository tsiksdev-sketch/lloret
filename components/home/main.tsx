"use client";

import Link from "next/link";
import Image from "next/image";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Play,
  Heart,
  ShieldCheck,
  ArrowRight,
  Star,
  HandHeart,
  Users2,
  Home as HomeIcon,
  Users,
  X,
  Phone,
  Loader2,
} from "lucide-react";

const services = [{ src: "/service-1.jpg" }, { src: "/service-2.jpg" }, { src: "/service-3.jpg" }];

const reels = [
  {
    img: "/care-black-carer-white-man.jpg",
    icon: HandHeart,
    title: "Companionship",
    body: "Real company, real conversation the quiet difference of someone being there.",
    details: [
      "Friendly visits that feel comfortable and respectful",
      "Support to chat, relax, and feel less alone",
      "Confidence-building routine and wellbeing check-ins",
    ],
  },
  {
    img: "/care-female-to-female.jpg",
    icon: Users2,
    title: "Appointment Escorts",
    body: "Hospital, GP, and community outings supported end to end.",
    details: ["Booking support guidance", "Safe, calm escorts", "Help before/after appointments"],
  },
  {
    img: "/care-male-to-male-support.jpg",
    icon: HomeIcon,
    title: "Domestic Support",
    body: "Meal prep, shopping, errands, and light home tasks that keep life running.",
    details: ["Meal preparation", "Shopping & errands", "Light home tasks & support with routines"],
  },
];

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const m = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!m) return;
    const update = () => setReduced(!!m.matches);
    update();
    m.addEventListener?.("change", update);
    return () => m.removeEventListener?.("change", update);
  }, []);
  return reduced;
}

function useScrollReveal(selector = "[data-reveal]") {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll(selector));
    if (!els.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            (e.target as HTMLElement).classList.add("reveal--in");
            obs.unobserve(e.target);
          }
        }
      },
      { threshold: 0.18 }
    );

    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [selector]);
}

export default function Home() {
  const reducedMotion = usePrefersReducedMotion();
  useScrollReveal();

  const [activeService, setActiveService] = useState<number | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [toast, setToast] = useState<string | null>(null);

  const closeModal = () => setActiveService(null);

  // Close modal on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveService(null);
        setDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const toastTimer = useRef<number | null>(null);
  useEffect(() => {
    if (!toast) return;
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 3500);
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, [toast]);

  const values = useMemo(
    () => ["Compassion", "Respect", "Dignity", "Independence", "Integrity", "Excellence"],
    []
  );

  const modalService = activeService === null ? null : reels[activeService];

  const submit = async () => {
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 900));
    setSubmitting(false);
    setDrawerOpen(false);
    setForm({ name: "", phone: "", message: "" });
    setToast("Thanks! We’ll get back to you shortly.");
  };

  return (
    <>
      <style jsx global>{`
        .reveal {
          opacity: 0;
          transform: translateY(14px);
          transition: opacity 650ms ease, transform 650ms ease;
        }
        .reveal--in {
          opacity: 1;
          transform: translateY(0px);
        }

        /* Floating + hover micro interactions */
        .floaty {
          animation: floaty 4.5s ease-in-out infinite;
        }
        .floaty-slow {
          animation: floaty 7s ease-in-out infinite;
        }
        @keyframes floaty {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        .ring-pulse {
          position: relative;
          isolation: isolate;
        }
        .ring-pulse::after {
          content: "";
          position: absolute;
          inset: -10px;
          border-radius: 9999px;
          border: 1px solid rgba(255, 255, 255, 0.35);
          opacity: 0;
          transform: scale(0.9);
          animation: ringPulse 2.2s ease-in-out infinite;
          pointer-events: none;
        }
        @keyframes ringPulse {
          0% {
            opacity: 0;
            transform: scale(0.85);
          }
          30% {
            opacity: 0.7;
          }
          100% {
            opacity: 0;
            transform: scale(1.15);
          }
        }

        /* Service modal */
        .backdrop {
          background: rgba(10, 10, 25, 0.55);
          backdrop-filter: blur(8px);
        }

        /* flip cards */
        .value-card {
          perspective: 1000px;
        }
        .value-card-inner {
          transform-style: preserve-3d;
          transition: transform 700ms cubic-bezier(0.2, 0.8, 0.2, 1);
        }
        .value-card:hover .value-card-inner {
          transform: rotateY(180deg);
        }
        .value-face {
          backface-visibility: hidden;
        }
        .value-back {
          transform: rotateY(180deg);
        }

        /* Reduce motion */
        @media (prefers-reduced-motion: reduce) {
          .floaty,
          .floaty-slow,
          .ring-pulse::after {
            animation: none !important;
          }
          .reveal {
            transition: none !important;
          }
        }
      `}</style>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" />
        <div className="absolute -top-40 -right-40 w-130 h-130 rounded-full bg-secondary/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-105 h-105 rounded-full bg-secondary/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10 pt-16 lg:pt-24 pb-28 grid lg:grid-cols-2 gap-14 items-center">
          {/* Left */}
          <div className="relative z-10">
            <div className="reveal" data-reveal>
              <span className="inline-flex items-center gap-2 rounded-full bg-secondary/15 text-secondary px-4 py-1.5 text-sm font-medium">
                <Heart className="h-4 w-4" /> Community support in Biggleswade, Bedfordshire
              </span>

              <h1 className="mt-6 font-display text-5xl md:text-6xl lg:text-7xl leading-[1.02] text-primary text-balance">
                Care that feels like{" "}
                <span className="italic text-secondary">family,</span>{" "}
                in the place you call{" "}
                <span className="relative inline-block">
                  <span className="text-secondary">home.</span>
                  <svg
                    className="absolute -bottom-2 left-0 w-full"
                    height="10"
                    viewBox="0 0 100 10"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M0,5 Q25,0 50,5 T100,5"
                      stroke="currentColor"
                      strokeWidth="2"
                      fill="none"
                      className="text-secondary"
                    />
                  </svg>
                </span>
              </h1>

              <p className="mt-6 max-w-lg text-lg text-muted-foreground">
                Lloret Care Ltd provides compassionate, person-centred community support that
                promotes independence, dignity, and wellbeing  tailored around who you are and
                how you want to live.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-7 py-3.5 font-semibold shadow-lg hover:brightness-110 transition"
                >
                  Arrange a chat <ArrowRight className="h-4 w-4" />
                </Link>

                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full border-2 border-primary/20 text-primary px-7 py-3.5 font-semibold hover:bg-primary/5 transition"
                >
                  Request a callback
                </button>
              </div>

              {/* Ratings */}
              <div className="mt-10 flex items-center gap-6">
                <div className="flex -space-x-3">
                  {services.map((s, i) => (
                    <Image
                      key={i}
                      src={s.src}
                      height={100}
                      width={100}
                      alt=""
                      className="h-11 w-11 rounded-full ring-4 ring-background object-cover"
                    />
                  ))}
                </div>

                <div>
                  <div className="flex text-secondary">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    <span className="font-semibold text-foreground">15+ years</span> of care leadership
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right — creative image */}
          <div className="relative">
            <div className="absolute -inset-6 rounded-[2.5rem] bg-linear-to-br from-secondary/25 via-secondary/10 to-primary/20 blur-2xl" />

            <div className="relative rounded-[2.5rem] overflow-hidden shadow-soft aspect-4/5 bg-card">
              <Image
                src="/care-shopping-wheelchair.jpg"
                alt="Care support that feels warm and respectful"
                className="h-full w-full object-cover"
                width={1024}
                height={1024}
              />
              <div className="absolute inset-0 bg-linear-to-t from-primary/40 via-transparent to-transparent" />

              <button
                type="button"
                className="absolute inset-0 m-auto h-20 w-20 rounded-full bg-background/90 backdrop-blur flex items-center justify-center ring-pulse transition hover:brightness-110"
                onClick={() => setActiveService(0)}
                aria-label="Watch how support feels"
              >
                <span className="absolute inset-0 rounded-full bg-background/60 animate-pulse-ring" />
                <Play className="h-8 w-8 text-primary fill-primary translate-x-0.5 relative" />
              </button>
            </div>

            {/* Floating cards */}
            <div
              className={`absolute -left-6 top-16 bg-card rounded-2xl shadow-soft px-4 py-3 flex items-center gap-3 border border-border ${
                reducedMotion ? "" : "floaty"
              }`}
            >
              <div className="h-10 w-10 rounded-xl bg-secondary/15 flex items-center justify-center">
                <HandHeart className="h-5 w-5 text-secondary" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Welfare check</div>
                <div className="font-semibold text-primary text-sm">Today · 9:30 AM</div>
              </div>
            </div>

            <div
              className={`absolute -right-4 bottom-24 bg-card rounded-2xl shadow-soft px-4 py-3 flex items-center gap-3 border border-border ${
                reducedMotion ? "" : "floaty-slow"
              }`}
            >
              <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Heart className="h-5 w-5 text-primary fill-primary" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Serving with</div>
                <div className="font-semibold text-primary text-sm">Compassion</div>
              </div>
            </div>

            <div className="absolute -right-6 top-6 bg-secondary text-secondary-foreground rounded-full h-14 w-14 flex items-center justify-center shadow-soft">
              <Heart className="h-6 w-6" />
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 -mt-10">
       <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
  {[
    {
      icon: ShieldCheck,
      title: "Compassionate & Reliable",
      body: "Support you can count on turning up, listening, and doing what we said we would.",
    },
    {
      icon: Heart,
      title: "Dignity & Independence",
      body: "Care built around personal needs, preferences, and goals never a one-size plan.",
    },
    {
      icon: Users,
      title: "Experienced Leadership",
      body: "Led by 15+ years across residential, nursing, community, and complex-needs services.",
    },
  ].map((f, i) => {
    const isPrimary = i % 2 === 0;

    return (
      <div
        key={f.title}
        className={`reveal rounded-2xl  p-6 shadow-2xl cursor-pointer hover:scale-105 transition ${
            isPrimary ? "bg-primary" : "bg-secondary"
          }`}
        data-reveal
      >
        <div
          className={`h-12 w-12 rounded-xl border border-white flex items-center justify-center text-white `}
        >
          <f.icon className="h-6 w-6" />
        </div>

        <h3 className="mt-4 text-xl text-white">{f.title}</h3>
        <p className="mt-1 text-white text-sm">{f.body}</p>
      </div>
    );
  })}
</div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 mt-24">
        <div className="flex items-end justify-between gap-6 flex-wrap">
          <div className="reveal" data-reveal>
            <span className="text-secondary font-medium">Our support</span>
            <h2 className="mt-2 text-4xl md:text-5xl text-primary max-w-xl">
              Thoughtful community support, delivered where it matters.
            </h2>
          </div>

          <Link
            href="/services"
            className="reveal inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
            data-reveal
          >
            See all services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {reels.map((s, i) => (
            <article
              key={s.title}
              className="reveal group rounded-3xl overflow-hidden bg-card border border-border shadow-sm hover:shadow-soft transition cursor-pointer"
              data-reveal
              onClick={() => setActiveService(i)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") setActiveService(i);
              }}
              aria-label={`Open details for ${s.title}`}
            >
              <div className="aspect-4/3 overflow-hidden">
                <Image
                  src={s.img}
                  alt={s.title}
                  loading="lazy"
                  width={800}
                  height={600}
                  className="h-full w-full object-cover group-hover:scale-105 transition duration-700"
                />
              </div>

              <div className="p-6">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-secondary/15 flex items-center justify-center text-secondary">
                    <s.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-2xl text-primary">{s.title}</h3>
                </div>
                <p className="mt-3 text-muted-foreground">{s.body}</p>

                <div className="mt-5 inline-flex items-center gap-2 text-primary font-semibold">
                  Quick view <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* VALUES STRIP (now interactive flip cards) */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 mt-28">
        <div className="rounded-4xl bg-secondary/10 border border-secondary/20 p-10 md:p-14">
          <div className="max-w-2xl reveal" data-reveal>
            <span className="text-secondary font-medium">Our values</span>
            <h2 className="mt-2 text-4xl md:text-5xl text-primary">
              What we stand for, in every visit.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-6 gap-4">
            {values.map((v) => (
              <div key={v} className="reveal value-card" data-reveal>
                <div className="value-card-inner">
                  <div className="value-face rounded-2xl bg-card border border-border p-5 text-center">
                    <div className="font-display text-lg text-primary">{v}</div>
                    <div className="mt-2 text-xs text-muted-foreground">Hover to learn</div>
                  </div>
                  <div className="value-face value-back rounded-2xl bg-primary/5 border border-primary/20 p-5 text-center">
                    <div className="font-display text-lg text-primary">{v}</div>
                    <div className="mt-2 text-xs text-muted-foreground">
                      Every support plan is shaped by this.
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA + drawer */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 my-28">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-primary text-primary-foreground p-10 md:p-16">
          <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-secondary/30 blur-3xl" />
          <div className="absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-secondary/20 blur-3xl" />

          <div className="relative grid md:grid-cols-2 gap-8 items-center">
            <div className="reveal" data-reveal>
              <h2 className="text-4xl md:text-5xl">Not sure where to start?</h2>
              <p className="mt-4 text-primary-foreground/80 max-w-md">
                Have a chat with us. We’ll listen, understand what would help, and build a
                flexible plan around it no pressure.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {["Compassion-first", "Person-centred", "Reliable support"].map((t) => (
                  <span key={t} className="rounded-full bg-background/10 px-3 py-1 text-sm">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col md:flex-row md:justify-end gap-3 items-center reveal" data-reveal>
              <button
                type="button"
               
                className="inline-flex items-center gap-2 rounded-full bg-secondary text-secondary-foreground px-7 py-3.5 font-semibold shadow hover:brightness-110 transition"
              >
                <Phone className="h-4 w-4" />
                Request a callback
              </button>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-background/10 px-7 py-3.5 font-semibold hover:bg-background/15 transition"
              >
                Contact us <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Service Modal */}
      {modalService && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 backdrop" onClick={closeModal} />
          <div className="relative h-full flex items-center justify-center px-4 py-8">
            <div className="w-full max-w-3xl rounded-3xl overflow-hidden bg-card border border-border shadow-soft">
              <div className="relative aspect-video">
                <Image
                  src={modalService.img}
                  alt={modalService.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/10 to-transparent" />
                <button
                  className="absolute top-4 right-4 rounded-full bg-background/70 hover:bg-background transition p-2"
                  onClick={closeModal}
                  aria-label="Close"
                >
                  <X className="h-5 w-5" />
                </button>
                <div className="absolute left-5 bottom-5">
                  <div className="inline-flex items-center gap-2 rounded-full bg-background/70 backdrop-blur px-3 py-1.5 text-sm">
                    <modalService.icon className="h-4 w-4 text-primary" />
                    <span className="text-primary">{modalService.title}</span>
                  </div>
                </div>
              </div>

              <div className="p-6 md:p-7">
                <p className="text-muted-foreground text-lg">{modalService.body}</p>

                <div className="mt-6 grid sm:grid-cols-2 gap-3">
                  {modalService.details.map((d) => (
                    <div
                      key={d}
                      className="rounded-2xl border border-border bg-secondary/10 p-4"
                    >
                      <div className="font-semibold text-primary">Support includes</div>
                      <div className="text-sm text-muted-foreground mt-1">{d}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-7 py-3.5 font-semibold hover:brightness-110 transition"
                    onClick={closeModal}
                  >
                    Talk to us <ArrowRight className="h-4 w-4" />
                  </Link>
                  <button
                    type="button"
                    className="inline-flex items-center gap-2 rounded-full border-2 border-primary/20 text-primary px-7 py-3.5 font-semibold hover:bg-primary/5 transition"
                    onClick={() => {
                      closeModal();
                    
                    }}
                  >
                    Request a callback
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}


      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-4">
          <div className="rounded-2xl bg-primary text-primary-foreground shadow-soft px-4 py-3">
            {toast}
          </div>
        </div>
      )}
    </>
  );
}