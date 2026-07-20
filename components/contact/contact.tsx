'use client'

import { PageHeader, LeafDecor, useReveal, services } from "../site";
import { useState } from "react";
import { z } from "zod";
import { Phone, Mail, MapPin, Send, Check, User, MapPinned } from "lucide-react";



const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: z.string().trim().min(6, "Please enter a valid phone").max(30),
  location: z.string().trim().min(2, "Please enter your location or postcode").max(120),
  service: z.string().min(1, "Please choose a service"),
  message: z.string().trim().min(10, "Please share a little more").max(1500),
});

type FormState = z.infer<typeof schema>;
type Errors = Partial<Record<keyof FormState, string>>;

const initial: FormState = { name: "", email: "", phone: "", location: "", service: "", message: "" };

export default function ContactPage() {
  const ref = useReveal();
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const update = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: undefined }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      const errs: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FormState;
        if (!errs[key]) errs[key] = issue.message;
      }
      setErrors(errs);
      return;
    }
    // No backend wired yet — simulate success. Connect to Lovable Cloud when ready.
    setSent(true);
    setForm(initial);
  };

  return (
    <div ref={ref}>
      <PageHeader
        eyebrow="Contact us"
        title={<>Let's <em className="text-secondary not-italic">talk.</em></>}
        lede="Tell us a little about the support you're looking for and we'll be in touch  usually within one working day."
      />

      <section className="pb-24">
        <div className="mx-auto max-w-6xl px-6 grid lg:grid-cols-[1fr_1.15fr] gap-10">
          {/* Info column */}
          <aside className="space-y-4" data-reveal>
            <div className="relative rounded-3xl bg-primary text-primary-foreground p-8 overflow-hidden shadow-(--shadow-soft)">
              <div className="absolute -top-16 -right-10 h-52 w-52 rounded-full bg-secondary/30 blur-3xl" />
              <LeafDecor />
              <p className="text-xs uppercase tracking-[0.25em] text-secondary font-semibold relative">Reach out</p>
              <h2 className="mt-3 font-display text-3xl md:text-4xl leading-tight relative">
                Kindness is only a call away.
              </h2>
              <p className="mt-4 text-primary-foreground/75 text-sm relative">
                Prefer to speak to someone directly? Our team is here to listen  no pressure, no jargon, just honest guidance.
              </p>
            </div>

            <a href="tel:07379905269" className="flex items-center gap-4 rounded-2xl bg-card ring-1 ring-border p-5 hover:ring-secondary/60 hover:-translate-y-0.5 transition shadow-(--shadow-card)">
              <div className="h-12 w-12 rounded-full bg-secondary/15 text-secondary grid place-items-center"><Phone className="h-5 w-5" /></div>
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">Call us</div>
                <div className="font-display text-lg text-primary">07379 905269</div>
              </div>
            </a>
            <a href="mailto:info@lloretcare.net" className="flex items-center gap-4 rounded-2xl bg-card ring-1 ring-border p-5 hover:ring-secondary/60 hover:-translate-y-0.5 transition shadow-(--shadow-card)">
              <div className="h-12 w-12 rounded-full bg-secondary/15 text-secondary grid place-items-center"><Mail className="h-5 w-5" /></div>
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">Email</div>
                <div className="font-display text-lg text-primary">info@lloretcare.net</div>
              </div>
            </a>
            <div className="flex items-center gap-4 rounded-2xl bg-card ring-1 ring-border p-5 shadow-(--shadow-card)">
              <div className="h-12 w-12 rounded-full bg-secondary/15 text-secondary grid place-items-center"><MapPin className="h-5 w-5" /></div>
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">Based in</div>
                <div className="font-display text-lg text-primary">Biggleswade, Bedfordshire</div>
              </div>
            </div>
          </aside>

          {/* Form column */}
          <div data-reveal className="relative rounded-[2rem] bg-card ring-1 ring-border p-8 md:p-10 shadow-(--shadow-soft) overflow-hidden">
            <LeafDecor side="left" />
            <div className="relative">
              <p className="text-xs uppercase tracking-[0.25em] text-secondary font-semibold">Send a message</p>
              <h2 className="mt-3 font-display text-3xl md:text-4xl text-primary leading-tight">Enquiry form</h2>
              <p className="mt-3 text-sm text-muted-foreground">All fields are required. We'll never share your details.</p>

              {sent ? (
                <div className="mt-8 rounded-2xl bg-secondary/15 ring-1 ring-secondary/40 p-6 flex gap-4 items-start">
                  <div className="h-10 w-10 rounded-full bg-secondary text-secondary-foreground grid place-items-center shrink-0">
                    <Check className="h-5 w-5" strokeWidth={3} />
                  </div>
                  <div>
                    <div className="font-display text-xl text-primary">Thank you — we've received your message.</div>
                    <p className="mt-1 text-sm text-foreground/70">A member of our team will be in touch shortly. If your request is urgent please call 07379 905269.</p>
                    <button type="button" onClick={() => setSent(false)} className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">Send another message</button>
                  </div>
                </div>
              ) : (
                <form onSubmit={submit} noValidate className="mt-8 grid sm:grid-cols-2 gap-5">
                  <Field label="Full name" error={errors.name} icon={<User className="h-4 w-4" />}>
                    <input value={form.name} onChange={update("name")} className={inputCls} placeholder="Jane Doe" />
                  </Field>
                  <Field label="Email address" error={errors.email} icon={<Mail className="h-4 w-4" />}>
                    <input type="email" value={form.email} onChange={update("email")} className={inputCls} placeholder="jane@example.com" />
                  </Field>
                  <Field label="Phone number" error={errors.phone} icon={<Phone className="h-4 w-4" />}>
                    <input type="tel" value={form.phone} onChange={update("phone")} className={inputCls} placeholder="07000 000000" />
                  </Field>
                  <Field label="Your location / postcode" error={errors.location} icon={<MapPinned className="h-4 w-4" />}>
                    <input value={form.location} onChange={update("location")} className={inputCls} placeholder="Biggleswade, SG18" />
                  </Field>
                  <div className="sm:col-span-2">
                    <Field label="I am enquiring about..." error={errors.service}>
                      <select value={form.service} onChange={update("service")} className={inputCls}>
                        <option value="">Please select a service</option>
                        {services.map((s) => <option key={s.title} value={s.title}>{s.title}</option>)}
                        <option value="Other / General enquiry">Other / General enquiry</option>
                      </select>
                    </Field>
                  </div>
                  <div className="sm:col-span-2">
                    <Field label="Your message" error={errors.message}>
                      <textarea value={form.message} onChange={update("message")} rows={5} className={inputCls} placeholder="Tell us about the support you're looking for..." />
                    </Field>
                  </div>
                  <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-4 pt-2">
                    <p className="text-xs text-muted-foreground max-w-xs">By submitting you agree to be contacted regarding your enquiry.</p>
                    <button type="submit" className="group inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-7 py-3.5 font-medium shadow-(--shadow-soft) hover:bg-primary/90 transition">
                      Send message
                      <Send className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

const inputCls =
  "w-full rounded-xl border border-border bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition";

function Field({
  label, error, children, icon,
}: { label: string; error?: string; children: React.ReactNode; icon?: React.ReactNode }) {
  return (
    <label className="block">
      <span className="flex items-center gap-1.5 text-xs uppercase tracking-widest text-primary/80 font-semibold">
        {icon}
        {label}
      </span>
      <div className="mt-2">{children}</div>
      {error ? <span className="mt-1.5 block text-xs text-destructive font-medium">{error}</span> : null}
    </label>
  );
}