import { Check, X } from "lucide-react";

const forYou = [
  "You're spending $10k\u2013$30k+ per month on ads.",
  "Ads work, but efficiency is declining.",
  "You understand market dynamics.",
  "You're open to collaboration.",
];

const notForYou = [
  "You're not running paid ads.",
  "You're still testing if ads work.",
  "You want better leads instead of better economics.",
  "You're uncomfortable sharing acquisition.",
];

export function FitSection() {
  return (
    <section className="px-6 py-24" id="fit">
      <div className="mx-auto max-w-5xl">
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-accent">
            Fit
          </p>
          <h2 className="font-heading text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            This is for you if&hellip;
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            {"You're"} spending $10k&ndash;$30k+ per month on ads.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {/* For You */}
          <div className="rounded-2xl border border-border bg-card p-8">
            <h3 className="font-heading mb-6 text-lg font-semibold text-foreground">
              This is for you if&hellip;
            </h3>
            <ul className="flex flex-col gap-4">
              {forYou.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent">
                    <Check className="h-3 w-3 text-accent-foreground" />
                  </span>
                  <span className="text-foreground leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Not For You */}
          <div className="rounded-2xl border border-border bg-card p-8">
            <h3 className="font-heading mb-6 text-lg font-semibold text-foreground">
              This is not for you if&hellip;
            </h3>
            <ul className="flex flex-col gap-4">
              {notForYou.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-muted">
                    <X className="h-3 w-3 text-muted-foreground" />
                  </span>
                  <span className="text-muted-foreground leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
