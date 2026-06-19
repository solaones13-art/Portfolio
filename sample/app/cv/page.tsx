import Link from "next/link";
import Nav from "@/components/Nav";
import SiteFooter from "@/components/SiteFooter";
import { profile } from "@/lib/content";

export default function CVPage() {
  return (
    <div className="theme-dark bg-background text-on-surface">
      <Nav variant="dark" />

      <main className="mx-auto max-w-[1280px] px-6 py-32 md:px-16">
        <section className="grid gap-8 lg:grid-cols-[300px_1fr]">
          <aside className="border border-outline/20 bg-surface-container-low p-8">
            <span className="font-label-sm text-label-sm uppercase text-secondary">
              Resume
            </span>
            <h1 className="mt-4 font-headline-lg text-headline-lg text-primary">
              {profile.name}
            </h1>
            <p className="mt-3 font-body-md text-body-md text-on-surface-variant">
              {profile.role}
            </p>

            <div className="mt-8 flex flex-col gap-3">
              <a
                href="/resume.pdf"
                download
                className="flex items-center justify-center gap-2 bg-secondary px-5 py-4 font-label-sm text-label-sm text-on-secondary transition-colors hover:bg-secondary/90"
              >
                Download
                <span className="material-symbols-outlined text-[18px]">
                  download
                </span>
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 border border-outline/20 bg-surface px-5 py-4 font-label-sm text-label-sm text-secondary transition-colors hover:bg-surface-container-high"
              >
                Print
                <span className="material-symbols-outlined text-[18px]">
                  print
                </span>
              </a>
              <Link
                href="/"
                className="flex items-center justify-center gap-2 border border-outline/20 px-5 py-4 font-label-sm text-label-sm text-on-surface-variant transition-colors hover:border-secondary hover:text-secondary"
              >
                Back Home
              </Link>
            </div>
          </aside>

          <div className="overflow-hidden border border-outline/20 bg-surface-container-low">
            <div className="flex flex-col gap-3 border-b border-outline/20 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-label-sm text-label-sm uppercase text-secondary">
                Resume Preview
              </p>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-outline/20 px-4 py-2 font-label-sm text-label-sm text-on-surface-variant transition-colors hover:border-secondary hover:text-secondary"
              >
                Open Full PDF
                <span className="material-symbols-outlined text-[18px]">
                  open_in_new
                </span>
              </a>
            </div>
            <div className="bg-black px-3 py-6 sm:px-8 lg:px-12">
              <div className="mx-auto max-w-[860px] overflow-hidden bg-white shadow-[0_24px_80px_rgba(0,0,0,0.45)]">
                <iframe
                  src="/resume.pdf#toolbar=0&navpanes=0&scrollbar=0&view=FitH"
                  title={`${profile.name} resume PDF`}
                  className="h-[820px] w-full bg-white"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter variant="dark" />
    </div>
  );
}
