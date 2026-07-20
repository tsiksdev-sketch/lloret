'use client'

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { nav } from "@/constants";
import Image from "next/image";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky p-2 top-0 z-50 backdrop-blur-md bg-background/80">
      <div className="mx-auto max-w-7xl px-6 lg:px-10  relative  flex items-center justify-between">
       
        <Link href="/" className="flex items-center  gap-3">
          <Image
            height={500}
            width={500}
            src="/logo.png"
            alt="Lloret Care Ltd"
            className="h-20 w-20 md:h-30 md:w-40 "
          />
        </Link>
        

        <nav className="hidden lg:flex items-center gap-1 rounded-full border border-border bg-card px-2 py-1.5 shadow-sm">
          {nav.map((n) => {
            const active = pathname === n.to;
            return (
              <Link
                key={n.to}
                href={n.to}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  active
                    ? "bg-primary text-primary-foreground shadow"
                    : "text-foreground/70 hover:text-foreground"
                }`}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href="tel:+447379905269"
            className="inline-flex items-center gap-2 rounded-full bg-secondary text-secondary-foreground px-5 py-2.5 text-sm font-semibold shadow hover:brightness-110 transition"
          >
            <Phone className="h-4 w-4" />
            07379 905269
          </a>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
          className="lg:hidden p-2 rounded-md text-foreground"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-background">
          <nav className="flex flex-col p-4 gap-1">
            {nav.map((n) => (
              <Link
                key={n.to}
                href={n.to}
                onClick={() => setOpen(false)}
                className="px-4 py-3 rounded-lg text-foreground font-medium hover:bg-muted"
              >
                {n.label}
              </Link>
            ))}

            <a
              href="tel:+447379905269"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-secondary text-secondary-foreground px-5 py-3 font-semibold"
            >
              <Phone className="h-4 w-4" /> 07379 905269
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}