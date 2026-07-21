"use client"

import { useState } from "react"
import { AlertCircle, Check, Loader2, Mail, MapPinned, Phone, Send, User } from "lucide-react"
import { LeafDecor, services } from "../site";

import { contact } from "@/lib/site";
import { ContactErrors, ContactFormState, contactSchema } from "@/lib/contact-shema";

const initial: ContactFormState = {
  name: "",
  email: "",
  phone: "",
  location: "",
  service: "",
  message: "",
}

const inputCls =
  "w-full rounded-xl border border-border bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition"

function Field({
  label,
  error,
  children,
  icon,
}: {
  label: string
  error?: string
  children: React.ReactNode
  icon?: React.ReactNode
}) {
  return (
    <label className="block">
      <span className="flex items-center gap-1.5 text-xs uppercase tracking-widest text-primary/80 font-semibold">
        {icon}
        {label}
      </span>
      <div className="mt-2">{children}</div>
      {error ? (
        <span className="mt-1.5 block text-xs text-destructive font-medium">
          {error}
        </span>
      ) : null}
    </label>
  )
}

export default function ContactForm() {
  const [form, setForm] = useState<ContactFormState>(initial)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [status, setStatus] = useState<"idle" | "submitting" | "sent">("idle")
  const [serverError, setServerError] = useState<string | null>(null)

  const update =
    (k: keyof ContactFormState) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) => {
      setForm((f) => ({ ...f, [k]: e.target.value }))
      if (errors[k]) setErrors((prev) => ({ ...prev, [k]: undefined }))
      if (serverError) setServerError(null)
    }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (status === "submitting") return

    setServerError(null)

    // Client-side validation
    const parsed = contactSchema.safeParse(form)
    if (!parsed.success) {
      const errs: ContactErrors = {}
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof ContactFormState
        if (!errs[key]) errs[key] = issue.message
      }
      setErrors(errs)
      return
    }

    setStatus("submitting")

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      })

      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as {
          error?: string
          fieldErrors?: ContactErrors
        } | null

        if (data?.fieldErrors) setErrors(data.fieldErrors)
        setServerError(data?.error ?? "Something went wrong. Please try again.")
        setStatus("idle")
        return
      }

      setStatus("sent")
      setForm(initial)
      setErrors({})
    } catch {
      setServerError("Network error. Please check your connection and try again.")
      setStatus("idle")
    }
  }

  return (
    <div className="relative rounded-[2rem] bg-card ring-1 ring-border p-8 md:p-10 shadow-(--shadow-soft) overflow-hidden">
       <LeafDecor side="left" />
      <div className="relative">
        <p className="text-xs uppercase tracking-[0.25em] text-secondary-foreground font-semibold">
          Send a message
        </p>
        <h2 className="mt-3 font-display text-3xl md:text-4xl text-primary leading-tight text-balance">
          Enquiry form
        </h2>
        <p className="mt-3 text-sm text-muted-foreground">
          All fields are required. We&apos;ll never share your details.
        </p>

        {status === "sent" ? (
          <div
            role="status"
            aria-live="polite"
            className="mt-8 rounded-2xl bg-secondary/15 ring-1 ring-secondary/40 p-6 flex gap-4 items-start"
          >
            <div className="h-10 w-10 rounded-full bg-primary text-primary-foreground grid place-items-center shrink-0">
              <Check className="h-5 w-5" strokeWidth={3} />
            </div>
            <div>
              <div className="font-display text-xl text-primary">
                Thank you — we&apos;ve received your message.
              </div>
              <p className="mt-1 text-sm text-foreground/70">
                A member of our team will be in touch shortly. If your request is
                urgent please call {contact.phone}.
              </p>

              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
              >
                Send another message
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="mt-8 grid sm:grid-cols-2 gap-5">
            {serverError ? (
              <div
                role="alert"
                aria-live="assertive"
                className="sm:col-span-2 flex items-center gap-2.5 rounded-xl bg-destructive/10 ring-1 ring-destructive/30 px-4 py-3 text-sm text-destructive font-medium"
              >
                <AlertCircle className="h-4 w-4 shrink-0" />
                {serverError}
              </div>
            ) : null}

            <Field label="Full name" error={errors.name} icon={<User className="h-4 w-4" />}>
              <input
                value={form.name}
                onChange={update("name")}
                className={inputCls}
                placeholder="Jane Doe"
                autoComplete="name"
              />
            </Field>

            <Field
              label="Email address"
              error={errors.email}
              icon={<Mail className="h-4 w-4" />}
            >
              <input
                type="email"
                value={form.email}
                onChange={update("email")}
                className={inputCls}
                placeholder="jane@example.com"
                autoComplete="email"
              />
            </Field>

            <Field
              label="Phone number"
              error={errors.phone}
              icon={<Phone className="h-4 w-4" />}
            >
              <input
                type="tel"
                value={form.phone}
                onChange={update("phone")}
                className={inputCls}
                placeholder="07000 000000"
                autoComplete="tel"
              />
            </Field>

            <Field
              label="Your location / postcode"
              error={errors.location}
              icon={<MapPinned className="h-4 w-4" />}
            >
              <input
                value={form.location}
                onChange={update("location")}
                className={inputCls}
                placeholder="Biggleswade, SG18"
                autoComplete="postal-code"
              />
            </Field>

            <div className="sm:col-span-2">
              <Field label="I am enquiring about..." error={errors.service}>
                <select
                  value={form.service}
                  onChange={update("service")}
                  className={inputCls}
                >
                  <option value="">Please select a service</option>
                  {services.map((s) => (
                    <option key={s.title} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                  <option value="Other / General enquiry">
                    Other / General enquiry
                  </option>
                </select>
              </Field>
            </div>

            <div className="sm:col-span-2">
              <Field label="Your message" error={errors.message}>
                <textarea
                  value={form.message}
                  onChange={update("message")}
                  rows={5}
                  className={inputCls}
                  placeholder="Tell us about the support you're looking for..."
                />
              </Field>
            </div>

            <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-4 pt-2">
              <p className="text-xs text-muted-foreground max-w-xs">
                By submitting you agree to be contacted regarding your enquiry.
              </p>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="group inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-7 py-3.5 font-medium shadow-(--shadow-soft) hover:bg-primary/90 transition disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === "submitting" ? (
                  <>
                    Sending
                    <Loader2 className="h-4 w-4 animate-spin" />
                  </>
                ) : (
                  <>
                    Send message
                    <Send className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
