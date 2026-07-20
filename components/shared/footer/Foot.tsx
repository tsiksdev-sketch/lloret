import React from 'react'
import Link from 'next/link'
import { nav } from '@/constants'
import { Mail, MapPin, Phone } from 'lucide-react'

function Foot() {
  return (
    <div>
       <footer className="relative bg-primary text-primary-foreground ">
      {/* Wavy water top */}
     <div
  aria-hidden
  className="pointer-events-none absolute left-0 right-0 -top-20 md:-top-25 h-24 md:h-32 overflow-hidden"
>
  <svg
    className="absolute inset-x-0 bottom-0 w-[200%] h-full animate-wave-slow "
    viewBox="0 0 2400 200"
    preserveAspectRatio="none"
  >
    <path
      d="M0,120 C300,180 600,40 1200,110 C1800,180 2100,60 2400,120 L2400,200 L0,200 Z"
      fill="#08294c"
    />
  </svg>

  <svg
    className="absolute inset-x-0 bottom-0 w-[200%] h-full animate-wave-fast "
    viewBox="0 0 2400 200"
    preserveAspectRatio="none"
  >
    <path
      d="M0,140 C400,80 800,180 1200,130 C1600,80 2000,180 2400,130 L2400,200 L0,200 Z"
      fill="#08294c"
    
    />
  </svg>

  <svg
    className="absolute inset-x-0 bottom-0 w-[200%] h-full animate-wave-mid"
    viewBox="0 0 2400 200"
    preserveAspectRatio="none"
  >
    <path
      d="M0,160 C300,120 700,200 1200,160 C1700,120 2100,200 2400,160 L2400,200 L0,200 Z"
      fill="#08294c"
    />
  </svg>
</div>
      {/* Subtle animated gradient wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 20% 0%, rgba(104,132,81,0.35), transparent 60%), radial-gradient(ellipse 50% 40% at 80% 100%, rgba(104,132,81,0.25), transparent 60%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-6 pt-28 md: pb-14 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <img src='lloret-logo.png' alt="Lloret Care " className="h-20 w-auto bg-cream rounded-xl p-1.5" />
            <div>
              <div className="font-display text-lg">Lloret Care </div>
              <div className="text-xs uppercase tracking-[0.2em] text-primary-foreground/70">Serving with compassion</div>
            </div>
          </div>
          <p className="mt-5 max-w-md text-primary-foreground/75 text-sm leading-relaxed">
            Supporting adults and children to live independently in the place they call home.
          </p>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-primary-foreground/60 font-semibold">Explore</div>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.map((n,i) => (
              <li key={i}>
                <Link href={n.to} className="hover:text-secondary transition-colors">{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-primary-foreground/60 font-semibold">Contact</div>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-secondary" /> 07379 905269</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-secondary" /> info@lloretcare.net</li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-secondary" /> Biggleswade, Bedfordshire</li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-primary-foreground/10">
        <div className="mx-auto max-w-7xl px-6 py-5 text-xs text-primary-foreground/60 flex flex-col md:flex-row items-center justify-between gap-2">
          <div>© {new Date().getFullYear()} Lloret Care . All rights reserved.</div>
          <div className="italic">Person-centred care · Trusted support · Quality you can rely on</div>
        </div>
      </div>
    </footer>
    </div>
   
  );

}

export default Foot