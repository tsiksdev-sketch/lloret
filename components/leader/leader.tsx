import Link from "next/link";
import { Award, BookOpen, Building2, Users, Baby, Brain, ClipboardCheck, GraduationCap, HeartHandshake, HomeIcon, ArrowRight } from "lucide-react";
import { PageHeader } from "../site";


const experience = [
  { icon: Building2, label: "Residential Care Homes" },
  { icon: HeartHandshake, label: "Nursing Homes" },
  { icon: HomeIcon, label: "Domiciliary & Community Support" },
  { icon: Brain, label: "Learning Disabilities Services" },
  { icon: ClipboardCheck, label: "Complex Needs Support" },
  { icon: Users, label: "Supported Living Services" },
  { icon: Baby, label: "Children's & Adult Services" },
  { icon: Award, label: "Health & Social Care Management" },
  { icon: BookOpen, label: "Service Development & Quality Assurance" },
  { icon: GraduationCap, label: "Staff Leadership, Training & Supervision" },
];

export default function Leadership() {
  return (
    <>
      <PageHeader
            eyebrow="Leadership"
            title={<>Experienced <em className="text-secondary not-italic">Leadership</em></>}
            lede="Lloret Care Ltd is led by a Director with over 15 years of experience in Health and Social Care  spanning a wide range of services and settings, with deep expertise in delivering high-quality care and positive outcomes."
          />

      <section className="mx-auto max-w-7xl px-6 lg:px-10 pt-16 pb-10">
        <span className="text-secondary font-medium">Experienced leadership</span>
        <h1 className="mt-3 font-display text-5xl md:text-6xl text-primary max-w-4xl text-balance">
          Built on 15+ years of care <span className="italic text-secondary">done properly.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          Lloret Care Ltd is led by a Director with over 15 years of experience in Health and
          Social Care  spanning a wide range of services and settings, with deep expertise
          in delivering high-quality care and positive outcomes.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="rounded-[2rem] bg-primary text-primary-foreground p-10 md:p-14 grid lg:grid-cols-5 gap-10 items-start">
          <div className="lg:col-span-2">
            <div className="h-24 w-24 rounded-3xl bg-secondary/25 flex items-center justify-center">
              <Award className="h-10 w-10 text-secondary-foreground" />
            </div>
            <h2 className="mt-6 text-3xl md:text-4xl text-primary-foreground">A foundation of professionalism.</h2>
            <p className="mt-4 text-primary-foreground/80">
              This wealth of experience ensures Lloret Care Ltd is built on a strong foundation
              of professionalism, compassion, and a commitment to achieving positive outcomes
              for the people we support.
            </p>
          </div>
          <div className="lg:col-span-3 grid sm:grid-cols-2 gap-3">
            {experience.map((e) => (
              <div key={e.label} className="flex items-center gap-3 rounded-2xl bg-primary-foreground/5 border border-primary-foreground/10 p-4">
                <div className="h-10 w-10 rounded-xl bg-secondary/25 flex items-center justify-center text-secondary-foreground shrink-0">
                  <e.icon className="h-5 w-5" />
                </div>
                <div className="text-sm text-primary-foreground/90">{e.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 lg:px-10 mt-24 grid md:grid-cols-3 gap-6">
        {[
          { title: "High-quality care", body: "Standards that don't slip every plan, every visit, every conversation." },
          { title: "Positive outcomes", body: "Support measured by what changes for the people we work with, not what's on a form." },
          { title: "Trained, supported staff", body: "Leadership, training, and supervision that lets caregivers do their best work." },
        ].map((v) => (
          <div key={v.title} className="rounded-3xl border border-border bg-card p-8">
            <h3 className="text-2xl text-primary">{v.title}</h3>
            <p className="mt-3 text-muted-foreground">{v.body}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-6 lg:px-10 my-24">
        <div className="rounded-[2rem] bg-secondary/10 border border-secondary/20 p-10 md:p-14 text-center">
          <h2 className="text-4xl md:text-5xl text-primary">Want to talk about your support needs?</h2>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
            We'd be glad to listen no pressure, no obligation.
          </p>
          <Link href="/contact" className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-7 py-3.5 font-semibold shadow hover:brightness-110 transition">
            Contact Lloret Care <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
