import Link from "next/link";
import Nav from "@/components/Nav";
import SiteFooter from "@/components/SiteFooter";
import { profile, projects } from "@/lib/content";

export default function HomePage() {
  const aboutParagraphs = profile.about.split("\n\n");
  const selectedProjects = projects.slice(0, 3);

  return (
    <div className="bg-background text-on-surface selection:bg-secondary-fixed selection:text-on-secondary-fixed">
      <Nav variant="light" />

      <main>
        <section
          className="flex min-h-screen flex-col overflow-hidden pt-20 md:flex-row"
          id="home"
        >
          <div className="flex w-full flex-col items-start justify-center bg-surface px-6 py-16 md:w-1/2 md:items-end md:px-50 md:py-0">
            <div className="max-w-xl">
              <span className="mb-4 inline-block font-label-sm text-label-sm uppercase tracking-widest text-secondary">
                {profile.tagline}
              </span>
              <h1 className="mb-8 font-display-lg text-display-lg-mobile text-primary md:text-display-lg">
                {profile.nameDisplay.split(" ").slice(0, 2).join(" ")} <br />{" "}
                {profile.nameDisplay.split(" ").slice(2).join(" ")}.
              </h1>
              <p className="mb-12 font-body-lg text-body-lg text-on-surface-variant">
                {aboutParagraphs[0]}
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#work"
                  className="flex items-center gap-2 bg-primary px-8 py-4 font-label-sm text-label-sm text-on-primary transition-all hover:opacity-90 active:scale-95"
                >
                  VIEW SELECTED WORK
                  <span className="material-symbols-outlined text-[18px]">
                    arrow_downward
                  </span>
                </a>
                <Link
                  href="/contact"
                  className="border border-outline-variant px-8 py-4 font-label-sm text-label-sm text-on-surface transition-all hover:border-secondary hover:text-secondary active:scale-95"
                >
                  GET IN TOUCH
                </Link>
              </div>
            </div>
          </div>

          <div className="flex h-[44vh] w-full items-center justify-center overflow-hidden bg-surface-container-highest px-6 py-8 md:min-h-[calc(100vh-5rem)] md:w-1/2 md:px-16">
            <div className="relative h-full max-h-[620px] w-full max-w-[520px] overflow-hidden">
              <div className="absolute inset-0 z-10 bg-gradient-to-tr from-primary/20 to-transparent" />
              <img
                alt={profile.name}
                src="/profile-pic.jpg"
                className="h-full w-full object-cover grayscale transition-all duration-700 ease-in-out hover:scale-105 hover:grayscale-0"
              />
            </div>
          </div>
        </section>

        <section className="bg-surface-container-lowest py-[120px]" id="work">
          <div className="mx-auto mb-8 max-w-[1280px] px-6 md:px-16">
            <div className="flex items-end justify-between">
              <div>
                <span className="font-label-sm text-label-sm uppercase text-secondary">
                  Case Studies
                </span>
                <h2 className="mt-2 font-headline-lg text-headline-lg">
                  Selected Work
                </h2>
              </div>
              <Link
                href="/projects"
                className="border-b border-outline-variant pb-1 font-label-sm text-label-sm text-on-surface-variant transition-colors hover:text-secondary"
              >
                VIEW ALL PROJECTS
              </Link>
            </div>
          </div>

          <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-8 px-6 pb-2 sm:grid-cols-2 lg:grid-cols-3 md:px-16">
            {selectedProjects.map((project) => (
              <div
                key={project.id}
                className="group cursor-pointer"
              >
                <div className="relative mb-4 aspect-[16/10] overflow-hidden bg-surface-container">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-primary/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <Link
                      href="/projects"
                      className="border border-on-primary/30 px-6 py-2 font-label-sm text-label-sm text-on-primary backdrop-blur-sm"
                    >
                      VIEW PROJECT
                    </Link>
                  </div>
                </div>
                <div>
                  <h3 className="font-headline-md text-headline-md transition-colors group-hover:text-secondary">
                    {project.title}
                  </h3>
                  <p className="mt-1 font-label-sm text-label-sm text-on-surface-variant">
                    {project.categoryLabel}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="overflow-hidden bg-surface py-[120px]" id="about">
          <div className="mx-auto max-w-[1280px] px-6 md:px-16">
            <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
              <div className="md:col-span-7">
                <span className="mb-4 block font-label-sm text-label-sm uppercase text-secondary">
                  About the Maker
                </span>
                <h2 className="mb-8 font-headline-lg text-headline-lg leading-tight">
                  Web Development <br /> and UI/UX Design.
                </h2>
                <div className="max-w-2xl space-y-6">
                  {aboutParagraphs.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 24)}
                      className="font-body-lg text-body-lg text-on-surface-variant"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
                <div className="mt-12 flex flex-col gap-8 sm:flex-row">
                  <div className="flex flex-col gap-2">
                    <span className="font-label-sm text-label-sm text-primary">
                      01. WEB DEVELOPMENT
                    </span>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      Building functional, high-performance digital solutions.
                    </p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <span className="font-label-sm text-label-sm text-primary">
                      02. UI/UX DESIGN
                    </span>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      Bridging back-end logic and intuitive user interfaces.
                    </p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <span className="font-label-sm text-label-sm text-primary">
                      03. IT INTERN
                    </span>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      Inspire Holdings Incorporated.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-center md:col-span-5 md:justify-end">
                <div className="group relative border border-outline-variant/30 bg-surface-container-low p-8 transition-all duration-500 hover-emerald-shadow">
                  <div className="absolute -left-4 -top-4 h-12 w-12 border-l-2 border-t-2 border-secondary" />
                  <div className="absolute -bottom-4 -right-4 h-12 w-12 border-b-2 border-r-2 border-secondary" />
                  <div className="text-center">
                    <span className="material-symbols-outlined mb-4 text-[48px] text-secondary">
                      description
                    </span>
                    <h3 className="mb-2 font-headline-md text-headline-md">
                      Curriculum Vitae
                    </h3>
                    <p className="mb-8 max-w-[240px] font-body-md text-body-md text-on-surface-variant">
                      Download my professional history and technical skillsets.
                    </p>
                    <div className="flex flex-col gap-3">
                      <a
                        href="/resume.pdf"
                        download
                        className="flex w-full items-center justify-center gap-2 bg-primary px-8 py-4 font-label-sm text-label-sm text-on-primary transition-colors hover:bg-secondary"
                      >
                        DOWNLOAD CV
                        <span className="material-symbols-outlined text-[18px]">
                          download
                        </span>
                      </a>
                      <Link
                        href="/cv"
                        className="border border-outline-variant px-8 py-4 font-label-sm text-label-sm text-on-surface transition-colors hover:border-secondary hover:text-secondary"
                      >
                        VIEW CV
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-primary py-[120px] text-on-primary" id="contact">
          <div className="mx-auto max-w-[1280px] px-6 text-center md:px-16">
            <h2 className="mb-12 font-display-lg text-display-lg-mobile md:text-display-lg">
              Have a vision? <br /> Let&apos;s build it.
            </h2>
            <div className="flex flex-wrap justify-center gap-8">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-4 font-headline-lg text-headline-lg text-secondary-fixed transition-colors hover:text-white"
              >
                {profile.email}
                <span className="material-symbols-outlined text-[32px]">
                  arrow_forward
                </span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter variant="light" />
    </div>
  );
}
