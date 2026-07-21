import Link from "next/link";

import {
  HandHeart, ShoppingBag, Users2, UtensilsCrossed, BellRing,
  Home as HomeIcon, Stethoscope, Coffee, Check, ArrowRight,
} from "lucide-react";
import { PageHeader } from "../site";


const services = [
  { img: '/companionship.jpg', icon: HandHeart, title: "Companionship", body: "A friendly, familiar presence  conversation, hobbies, and the small moments that keep life connected.", bullets: ["Regular visits", "Shared interests & hobbies", "Reduces isolation"] },
  { img: '/shopping-and-errands.jpg', icon: ShoppingBag, title: "Shopping & Errands", body: "Groceries, prescriptions, post office runs  practical help that keeps daily life moving.", bullets: ["Weekly shops", "Prescription pickup", "Personal errands"] },
  { img: '/community-outings.jpg', icon: Users2, title: "Community Outings", body: "Trips out to cafés, groups, appointments or events  staying part of the community that matters to you.", bullets: ["Cafés & groups", "Local events", "Safe transport support"] },
  { img: '/meal-preparation.jpg',icon: UtensilsCrossed, title: "Meal Preparation", body: "Nutritious, familiar meals cooked at home to taste, to routine, to preference.", bullets: ["Home-cooked meals", "Dietary preferences", "Batch cooking"] },
  { img: '/welfare-checks.jpg',icon: BellRing, title: "Welfare Checks", body: "Regular check-ins for peace of mind confirming safety, wellbeing, and everything's as it should be.", bullets: ["Scheduled visits", "Family updates", "Early flagging of concerns"] },
  { img: '/domestic-support.jpg', icon: HomeIcon, title: "Domestic Support", body: "Light housekeeping, laundry, tidying keeping the home comfortable and easy to live in.", bullets: ["Light cleaning", "Laundry & linen", "General tidying"] },
  { img: '/hospital-and-gp-escorts.jpg', icon: Stethoscope, title: "Hospital & GP Escorts", body: "Escorted support to and from appointments  with a familiar face there start to finish.", bullets: ["Door-to-door support", "Waiting-room company", "Note-taking if helpful"] },
  { img: '/respite-and-sittings.jpg', icon: Coffee, title: "Respite & Sitting", body: "A trusted hand when family carers need a break an hour, an afternoon, or longer.", bullets: ["Flexible scheduling", "Short or extended", "Family caregiver relief"] },
];

export default function Services() {
  return (
    <>
    <PageHeader
        eyebrow="What we offer"
        title={<>Our <em className="text-secondary not-italic">services.</em></>}
        lede="Non-regulated community support delivered by kind, dependable people who genuinely care."
      />

      <section className="mx-auto max-w-7xl px-6 lg:px-10 pt-16 pb-10">
        <span className="text-secondary font-medium">What we offer</span>
        <h1 className="mt-3 font-display text-5xl md:text-6xl text-primary max-w-3xl text-balance">
          Non-regulated community support, built around the <span className="italic text-secondary">whole person.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          Every plan is different because every person is. Start with one service or combine
          several we'll shape support around your routine, your preferences, and your goals.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 lg:px-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s) => (
          <article key={s.title} className="rounded-3xl bg-card border border-border overflow-hidden shadow-sm hover:shadow-soft transition flex flex-col">
            {s.img && (
              <div className="aspect-4/3 overflow-hidden">
                <img src={s.img} alt={s.title} loading="lazy" width={800} height={600} className="h-full w-full object-cover" />
              </div>
            )}
            <div className="p-7 flex-1 flex flex-col">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-secondary/15 flex items-center justify-center text-secondary">
                  <s.icon className="h-5 w-5" />
                </div>
                <h3 className="text-2xl text-primary">{s.title}</h3>
              </div>
              <p className="mt-3 text-muted-foreground">{s.body}</p>
              <ul className="mt-4 space-y-2">
                {s.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm text-foreground/80">
                    <Check className="h-4 w-4 mt-0.5 text-secondary shrink-0" /> {b}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-6 lg:px-10 my-24">
        <div className="rounded-[2rem] bg-primary text-primary-foreground p-10 md:p-14 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl text-primary-foreground">Flexible plans, honest conversations.</h2>
            <p className="mt-4 text-primary-foreground/80 max-w-md">
              Tell us what would help. We'll talk through options and design something that fits no pressure, no sales script.
            </p>
          </div>
          <div className="md:justify-self-end">
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-secondary text-secondary-foreground px-7 py-3.5 font-semibold shadow hover:brightness-110 transition">
              Request a support plan <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
