import Image from "next/image";

export function SiteFooter() {
  return (
    <footer className="border-t border-border px-6 py-12">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 md:flex-row">
        <Image
          src="/logo.png"
          alt="uni logo"
          width={100}
          height={36}
          className="h-8 w-auto"
        />
        <p className="text-sm text-muted-foreground">
          Leveraging shared acquisition to lower your cost per lead.
        </p>
      </div>
    </footer>
  );
}
