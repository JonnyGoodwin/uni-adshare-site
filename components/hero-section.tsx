 "use client";

import Image from "next/image";
import { PopupButton } from '@typeform/embed-react'

export function HeroSection() {
  return (
    <section className="px-6 pb-24 pt-16">
      <div className="mx-auto max-w-4xl">
        {/* Logo */}
        <div className="mb-16 flex justify-center">
          <Image
            src="/logo.png"
            alt="uni logo"
            width={160}
            height={60}
            className="h-12 w-auto"
            priority
          />
        </div>

        {/* Copy */}
        <div className="mb-16 text-center">
          <h1 className="font-heading text-balance text-4xl font-bold leading-tight tracking-tight text-foreground md:text-6xl lg:text-7xl">
            You're Funding the Entire Bidding War Alone. There's a Better Way.
          </h1>
          <p className="mx-auto mt-6 max-w-xxl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
            Shared acquisition lets you access a $100K/month paid engine while committing a fraction of the capital — and redeploying the rest wherever it matters most.
          </p>
        </div>

        {/* Video */}
        <div className="group relative overflow-hidden rounded-2xl border border-border bg-card">
          <div className="relative w-full overflow-hidden rounded-xl shadow-lg aspect-video">
            <iframe className="absolute inset-0 w-full h-full" src="https://www.youtube.com/embed/b1xjIQR4qVI" title="Uni Ads Intro" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen>
            </iframe>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <PopupButton id="vEFjruj9" style={{ fontSize: 20 }} className="gap-2 rounded-full bg-primary px-8 py-3 text-base font-semibold text-primary-foreground hover:bg-accent hover:text-accent-foreground">
            Apply for an acquisition pod
          </PopupButton>
          <p className="mt-4 text-xs text-muted-foreground">
            We lower your CPL by at least 25%, or we'll refund you entirely.
          </p>
        </div>
      </div>
    </section>
  );
}
