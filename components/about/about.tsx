"use client";

import Link from "next/link";
import Image from "next/image";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Heart,
  Award,
  Users,
  Clock,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  HandHeart,
  ChevronDown,
} from "lucide-react";
import { PageHeader } from "../site";

function useInView<T extends HTMLElement>(options?: IntersectionObserverInit) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      options ?? { threshold: 0.2 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [options]);

  return { ref, inView };
}

function useCountUp(target: number, durationMs = 900) {
  const [value, setValue] = useState(0);
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.3 });

  useEffect(() => {
    if (!inView) return;

    const start = performance.now();
    const from = 0;

    function tick(now: number) {
      const t = Math.min(1, (now - start) / durationMs);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - t, 3);
      const next = Math.round(from + (target - from) * eased);
      setValue(next);

      if (t < 1) requestAnimationFrame(tick);
    }

    setValue(0);
    requestAnimationFrame(tick);
  }, [inView, target, durationMs]);

  return { ref, value };
}

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.15 });

  return (
    <div
      ref={ref}
      className={[
        "transition-all duration-700 ease-out",
        inView ? "opacity-100 translate-y-0 blur-0" : "opacity-0 translate-y-6 blur-[2px]",
        className,
      ].join(" ")}
    >
      {children}
    </div>
  );
}

function AccordionItem({
  title,
  children,
  defaultOpen = false,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="rounded-2xl border border-border/60 bg-card/60 backdrop-blur-sm overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-white/5 transition"
        aria-expanded={open}
      >
        <span className="font-semibold text-primary">{title}</span>
        <ChevronDown className={["h-5 w-5 text-secondary transition-transform", open ? "rotate-180" : ""].join(" ")} />
      </button>

      <div
        className={[
          "grid transition-all",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        ].join(" ")}
      >
        <div className="overflow-hidden px-6 pb-5 text-muted-foreground text-sm md:text-[15px] leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
}

export default function About() {
  const reasons = useMemo(
    () => [
      {
        icon: HandHeart,
        title: "Compassionate & reliable",
        body: "Support that turns up, listens, and gets it right  every visit.",
      },
      {
        icon: Sparkles,
        title: "Independence & dignity",
        body: "We promote choice, control, and the small routines that make life yours.",
      },
      {
        icon: ShieldCheck,
        title: "Flexible, personalised plans",
        body: "Support shaped around your needs and preferences not a template.",
      },
      {
        icon: Award,
        title: "Experienced leadership",
        body: "15+ years across residential, nursing, community, and complex-needs services.",
      },
      {
        icon: Heart,
        title: "Kindness & respect",
        body: "Professionalism at the core, kindness at the heart of every interaction.",
      },
      {
        icon: Users,
        title: "Community-connected",
        body: "Helping people stay part of the places and people that matter to them.",
      },
    ],
    []
  );

  const stats = useMemo(
    () => [
      { icon: Clock, k: 15, suffix: "+", label: "Leadership experience" },
      { icon: Users, k: 2, suffix: "", label: "Adults & children" },
      { icon: HandHeart, k: 8, suffix: "", label: "Support services" },
      { icon: Heart, k: 6, suffix: "", label: "Guiding values" },
    ],
    []
  );

  return (
    <>
      <PageHeader
        eyebrow="About Lloret Care"
        title={
          <>
            A story rooted in <em className="text-secondary not-italic">care.</em>
          </>
        }
        lede="We are dedicated to providing compassionate, person-centred community support that promotes independence, dignity, and wellbeing."
      />

      {/* HERO / INTRO */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 pt-16 pb-10">
        <Reveal>
          <div className="flex items-start gap-4">
            <div className="mt-1 h-2.5 w-2.5 rounded-full bg-secondary" />
            <span className="text-secondary font-medium">About Lloret Care</span>
          </div>

          <h1 className="mt-4 font-display text-5xl md:text-6xl text-primary max-w-3xl text-balance leading-[1.05]">
            Serving with <span className="italic text-secondary">compassion</span>  one person at a time.
          </h1>

          <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
            At Lloret Care Ltd we are dedicated to providing compassionate, person-centred community support
            that promotes independence, dignity, and wellbeing. Every individual is unique, so our support is
            tailored to personal needs, preferences, and goals  helping people live well at home and stay
            connected to their community.
          </p>

          {/* Small interactive pill row */}
          <div className="mt-8 flex flex-wrap gap-2">
            {["Independence", "Dignity", "Wellbeing", "Community"].map((t) => (
              <span
                key={t}
                className="rounded-full border border-border/70 bg-card/60 backdrop-blur-sm px-4 py-2 text-sm text-primary hover:bg-secondary/10 transition"
              >
                {t}
              </span>
            ))}
          </div>
        </Reveal>
      </section>

      {/* PROMISE BLOCK */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 grid md:grid-cols-5 gap-8 items-stretch">
        <Reveal className="md:col-span-3 rounded-3xl overflow-hidden aspect-4/3 shadow-soft relative group">
          <div className="absolute inset-0 bg-linear-to-tr from-secondary/25 via-transparent to-white/0 opacity-0 group-hover:opacity-100 transition" />
          <Image
            src="/hero-care.jpg"
            alt="Caregiver supporting a client at home"
            width={1024}
            height={768}
            loading="lazy"
            className="h-full w-full object-cover transform group-hover:scale-[1.03] transition duration-500 ease-out"
          />
          <div className="absolute bottom-4 left-4 right-4">
            <div className="rounded-2xl bg-black/45 text-white/90 backdrop-blur-sm px-4 py-3 border border-white/15">
              <div className="text-sm font-semibold">Built around real people</div>
              <div className="text-xs text-white/70 mt-1">Care that fits your life not the other way around.</div>
            </div>
          </div>
        </Reveal>

        <Reveal className="md:col-span-2 rounded-3xl bg-primary text-primary-foreground p-8 md:p-10 flex flex-col justify-between">
          <div>
            <h2 className="text-3xl text-primary-foreground">Our promise</h2>
            <p className="mt-4 text-primary-foreground/80 leading-relaxed">
              Reliable, respectful, professional support delivered with kindness. We help people live well
              in the place they call home, on their own terms.
            </p>
          </div>

          <blockquote className="mt-8 border-l-2 border-secondary pl-4 italic text-primary-foreground/90">
            "Supporting adults and children to live independently in the place they call home."
            <div className="not-italic text-sm text-primary-foreground/60 mt-2">— Our mission</div>
          </blockquote>
        </Reveal>
      </section>

      {/* TRUSTED BY / WHY CHOOSE */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 mt-24">
        <Reveal>
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <div>
              <span className="text-secondary font-medium">Why choose us</span>
              <h2 className="mt-2 text-4xl md:text-5xl text-primary max-w-2xl leading-tight">
                Reasons families trust Lloret Care.
              </h2>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reasons.map((v) => (
            <Reveal key={v.title}>
              <div className="group rounded-3xl border border-border bg-card p-7 transition duration-300 hover:-translate-y-1 hover:border-secondary/40 hover:bg-secondary/5">
                <div className="h-11 w-11 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center">
                  <v.icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                </div>
                <h3 className="mt-4 text-xl text-primary">{v.title}</h3>
                <p className="mt-2 text-muted-foreground text-sm leading-relaxed">{v.body}</p>

                <div className="mt-5 flex items-center gap-2 text-sm text-secondary/90">
                 
                
                 
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* STATS (animated counters) */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 mt-24">
        <Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((s) => {
              const { ref, value } = useCountUp(s.k, 950);
              return (
                <div
                  key={s.label}
                  ref={ref}
                  className="rounded-2xl bg-card border border-border p-6 transition hover:border-secondary/40 hover:bg-secondary/5"
                >
                  <s.icon className="h-6 w-6 text-secondary" />
                  <div className="mt-4 font-display text-4xl text-primary">
                    {value}
                    {s.suffix}
                  </div>
                  <div className="text-muted-foreground text-sm mt-1">{s.label}</div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* VALUES (interactive accordion) */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 mt-24">
        <Reveal>
          <div className="rounded-[2rem] bg-secondary/10 border border-secondary/20 p-10 md:p-14">
            <div className="max-w-2xl">
              <span className="text-secondary font-medium">Our values</span>
              <h2 className="mt-2 text-4xl md:text-5xl text-primary">
                Compassion. Respect. Dignity. Independence. Integrity. Excellence.
              </h2>
              <p className="mt-4 text-muted-foreground">
                Six words we work by visible in every plan we write and every visit we make.
              </p>
            </div>

            <div className="mt-8 grid md:grid-cols-2 gap-4">
              <AccordionItem title="Compassion & respect" defaultOpen>
                We treat people the way we’d want our loved ones treated  listening first, speaking clearly,
                and supporting with dignity in every interaction.
              </AccordionItem>

              <AccordionItem title="Independence & integrity">
                We help you stay in control of your day-to-day life. Our plans are honest, consistent, and
                built around what matters to you.
              </AccordionItem>

              <AccordionItem title="Excellence in outcomes" >
                We aim for more than “tasks completed” — we focus on wellbeing, confidence, and meaningful
                progress over time.
              </AccordionItem>

              <AccordionItem title="Integrity in practice">
                Reliability isn’t a slogan. It’s our standard — with professional boundaries, transparent care,
                and respectful communication.
              </AccordionItem>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Leadership CTA (slight motion + clarity) */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 my-24">
        <Reveal>
          <div className="rounded-[2rem] bg-primary text-primary-foreground p-10 md:p-14 text-center relative overflow-hidden">
            <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-secondary/20 blur-2xl" />
            <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-secondary/15 blur-2xl" />

            <h2 className="relative text-4xl md:text-5xl text-primary-foreground">
              Meet the leadership behind Lloret Care.
            </h2>
            <p className="relative mt-3 text-primary-foreground/80 max-w-xl mx-auto leading-relaxed">
              15+ years across health and social care  a foundation of professionalism, compassion, and outcomes
              that matter.
            </p>

            <Link
              href="/lead"
              className="relative mt-6 inline-flex items-center gap-2 rounded-full bg-secondary text-secondary-foreground px-7 py-3.5 font-semibold shadow hover:brightness-110 transition hover:-translate-y-0.5"
            >
              About our leadership
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </section>

      {/* Tiny footer spacer */}
      <div className="h-10" />
    </>
  );
}