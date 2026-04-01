 "use client";

import { PopupButton } from '@typeform/embed-react'

export function CtaSection() {
  return (
    <section className="px-6 py-24" id="apply">
      <div className="mx-auto max-w-2xl text-center">
        <p className="mb-3 text-sm font-medium uppercase tracking-widest text-accent">
          Apply
        </p>
        <h2 className="font-heading text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          Submit an application.
          <br />
          <span className="text-muted-foreground">
            {"We'll"} take it from there.
          </span>
        </h2>
        <div className="mt-10">
          <PopupButton id="vEFjruj9" style={{ fontSize: 20 }} className="gap-2 rounded-full bg-primary px-8 py-3 text-base font-semibold text-primary-foreground hover:bg-accent hover:text-accent-foreground">
            Apply for an acquisition pod
          </PopupButton>
        </div>
      </div>
    </section>
  );
}
