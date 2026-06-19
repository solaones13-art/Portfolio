"use client";

import { useEffect } from "react";
import Nav from "@/components/Nav";
import SiteFooter from "@/components/SiteFooter";
import {
  certificates,
  education,
  profile,
  skills,
} from "@/lib/content";

export default function AboutPage() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".reveal-on-scroll").forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const aboutParagraphs = profile.about.split("\n\n");
  const frontendSkills = ["React", "Next.js", "Tailwind CSS", "JavaScript", "HTML"];
  const backendSkills = ["PHP", "SQL", "Nest.js"];

  return (
    <div className="theme-dark overflow-x-hidden bg-background text-on-surface">
      <Nav variant="dark" />

      <main className="pt-32">
        <section className="mx-auto mb-[120px] max-w-[1280px] px-6 md:px-16">
          <div className="grid grid-cols-12 items-end gap-8">
            <div className="col-span-12 lg:col-span-8">
              <span className="mb-4 block font-label-sm text-label-sm uppercase tracking-widest text-secondary">
                {profile.role}
              </span>
              <h1 className="mb-8 font-display-lg text-display-lg text-primary">
                {profile.nameDisplay.split(" ").slice(0, 2).join(" ")} <br />{" "}
                {profile.nameDisplay.split(" ").slice(2).join(" ")}.
              </h1>
              <p className="max-w-2xl font-body-lg text-body-lg leading-relaxed text-on-surface-variant">
                {aboutParagraphs[0]}
              </p>
            </div>
            <div className="col-span-12 flex justify-end lg:col-span-4">
              <div className="group relative aspect-[4/5] w-full overflow-hidden bg-surface-container">
                <img
                  src="/profile-pic.jpg"
                  alt={profile.name}
                  className="h-full w-full object-cover opacity-80 grayscale transition-all duration-700 group-hover:opacity-100 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 border border-outline/20" />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-surface-container py-[120px]">
          <div className="mx-auto max-w-[1280px] px-6 md:px-16">
            <div className="grid grid-cols-12 gap-8">
              <div className="col-span-12 lg:col-span-4">
                <h2 className="sticky top-32 font-headline-lg text-headline-lg text-primary">
                  The Narrative
                </h2>
              </div>
              <div className="col-span-12 lg:col-span-7 lg:col-start-6">
                <div className="space-y-12">
                  {aboutParagraphs.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 24)}
                      className="font-body-lg text-body-lg leading-loose text-on-surface"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-[120px]">
          <div className="mx-auto max-w-[1280px] px-6 md:px-16">
            <div className="grid grid-cols-12 gap-8">
              <div className="col-span-12 lg:col-span-4">
                <h2 className="font-headline-lg text-headline-lg text-primary">
                  Academic Foundation
                </h2>
              </div>
              <div className="col-span-12 lg:col-span-8">
                <div className="space-y-16 border-l border-outline/20 pl-8">
                  {education.map((item, index) => (
                    <div
                      key={item.school}
                      className="reveal-on-scroll relative"
                    >
                      <div
                        className={`absolute -left-[41px] top-2 h-4 w-4 rounded-full border-4 border-surface ${
                          index === 0 ? "bg-secondary" : "bg-outline"
                        }`}
                      />
                      <h3 className="mb-2 font-headline-md text-headline-md text-primary">
                        {item.school}
                      </h3>
                      <p className="mb-4 font-body-md text-body-md text-on-surface-variant">
                        {item.level}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="overflow-hidden bg-surface-container py-[120px]">
          <div className="mx-auto max-w-[1280px] px-6 md:px-16">
            <div className="mb-16">
              <h2 className="mb-4 font-headline-lg text-headline-lg text-primary">
                Technical Matrix
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                {skills.join(", ")}
              </p>
            </div>
            <div className="grid grid-cols-1 gap-px border border-outline/10 bg-outline/10 md:grid-cols-2">
              <div className="skill-grid-item group bg-surface p-8">
                <div className="mb-12 flex items-start justify-between">
                  <span className="font-label-sm text-label-sm text-secondary">
                    01 / FRONTEND
                  </span>
                  <div className="skill-dot h-2 w-2 rounded-full bg-outline/30 transition-all duration-300" />
                </div>
                <ul className="space-y-6">
                  {frontendSkills.map((skill) => (
                    <li
                      key={skill}
                      className="group/skill flex items-center justify-between"
                    >
                      <span className="font-headline-md text-headline-md text-on-surface transition-transform group-hover/skill:translate-x-2">
                        {skill}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="skill-grid-item group bg-surface p-8">
                <div className="mb-12 flex items-start justify-between">
                  <span className="font-label-sm text-label-sm text-secondary">
                    02 / BACKEND
                  </span>
                  <div className="skill-dot h-2 w-2 rounded-full bg-outline/30 transition-all duration-300" />
                </div>
                <ul className="space-y-6">
                  {backendSkills.map((skill) => (
                    <li
                      key={skill}
                      className="group/skill flex items-center justify-between"
                    >
                      <span className="font-headline-md text-headline-md text-on-surface transition-transform group-hover/skill:translate-x-2">
                        {skill}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-[120px]">
          <div className="mx-auto max-w-[1280px] px-6 md:px-16">
            <div className="mb-16">
              <h2 className="mb-4 font-headline-lg text-headline-lg text-primary">
                Certifications
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {certificates.map((cert) => (
                <div
                  key={cert.title}
                  className="border border-outline/20 bg-surface-container p-6"
                >
                  <h3 className="font-headline-md text-headline-md text-primary">
                    {cert.title}
                  </h3>
                  <p className="mt-2 font-body-md text-body-md text-on-surface-variant">
                    {cert.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>

      <SiteFooter variant="dark" />
    </div>
  );
}
