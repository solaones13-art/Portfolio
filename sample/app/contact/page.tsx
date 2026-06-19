"use client";

import { FormEvent, useEffect, useState } from "react";
import Nav from "@/components/Nav";
import SiteFooter from "@/components/SiteFooter";
import { profile, socialLinks } from "@/lib/content";

export default function ContactPage() {
  const [clock, setClock] = useState("--:--:--");
  const [sending, setSending] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    function updateClock() {
      const now = new Date();
      setClock(
        now.toLocaleTimeString("en-US", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    }
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name) {
      alert("Please enter your name.");
      return;
    }
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email.");
      return;
    }
    if (!message) {
      alert("Please enter a message.");
      return;
    }

    setSending(true);
    setStatusMessage("Redirecting to Gmail compose...");

    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${message}\n\n- ${name} (${email})`);
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}&su=${subject}&body=${body}`;

    window.location.href = gmailUrl;
    setSending(false);
  }

  return (
    <div className="theme-dark bg-background text-on-surface">
      <Nav variant="dark" />

      <main className="mx-auto max-w-[1280px] px-6 pb-[120px] pt-40 md:px-16">
        <header className="mb-16">
          <div className="mb-6 inline-flex items-center gap-2">
            <span className="h-px w-12 bg-secondary" />
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">
              Inquire
            </span>
          </div>
          <h1 className="max-w-4xl font-display-lg text-display-lg">
            Let&apos;s Build Something Together
          </h1>
        </header>

        <div className="grid grid-cols-12 items-start gap-8">
          <div className="col-span-12 space-y-12 lg:col-span-5">
            <p className="max-w-md font-body-lg text-body-lg leading-relaxed text-on-surface-variant">
              Send me a message or email directly at {profile.email}.
            </p>

            <div className="space-y-8">
              <div className="group flex items-start gap-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full glass-panel text-secondary transition-all duration-300 group-hover:bg-secondary group-hover:text-on-secondary">
                  <span className="material-symbols-outlined">
                    alternate_email
                  </span>
                </div>
                <div>
                  <p className="mb-1 font-label-sm text-label-sm uppercase text-on-surface-variant">
                    Email
                  </p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="font-headline-md text-headline-md transition-colors hover:text-secondary"
                  >
                    {profile.email}
                  </a>
                </div>
              </div>

              <div className="group flex items-start gap-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full glass-panel text-secondary transition-all duration-300 group-hover:bg-secondary group-hover:text-on-secondary">
                  <span className="material-symbols-outlined">link</span>
                </div>
                <div>
                  <p className="mb-1 font-label-sm text-label-sm uppercase text-on-surface-variant">
                    Professional
                  </p>
                  <div className="flex flex-col gap-2">
                    {socialLinks.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-headline-md text-headline-md transition-colors hover:text-secondary"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="glass-panel space-y-12 rounded-xl p-10 lg:p-16"
            >
              <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
                <div className="input-underline">
                  <label className="mb-4 block font-label-sm text-label-sm uppercase text-on-surface-variant">
                    Name
                  </label>
                  <input
                    name="name"
                    required
                    placeholder="Your name"
                    className="w-full border-none bg-transparent p-0 pb-4 text-headline-md placeholder:text-on-surface-variant focus:ring-0"
                  />
                </div>
                <div className="input-underline">
                  <label className="mb-4 block font-label-sm text-label-sm uppercase text-on-surface-variant">
                    Email Address
                  </label>
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="email@example.com"
                    className="w-full border-none bg-transparent p-0 pb-4 text-headline-md placeholder:text-on-surface-variant focus:ring-0"
                  />
                </div>
              </div>

              <div className="input-underline">
                <label className="mb-4 block font-label-sm text-label-sm uppercase text-on-surface-variant">
                  Message
                </label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  placeholder="Your message"
                  className="w-full resize-none border-none bg-transparent p-0 pb-4 text-headline-md placeholder:text-on-surface-variant focus:ring-0"
                />
              </div>

              <div className="flex flex-col items-end gap-4 pt-4">
                {statusMessage && (
                  <p className="font-label-sm text-label-sm text-secondary">
                    {statusMessage}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={sending}
                  className="group flex items-center gap-4 rounded-lg bg-secondary px-10 py-5 font-headline-md text-on-secondary transition-all hover:bg-secondary/90 active:scale-95 disabled:opacity-70"
                >
                  {sending ? "Redirecting..." : "Send Message"}
                  <span className="material-symbols-outlined transition-transform group-hover:translate-x-2">
                    arrow_forward
                  </span>
                </button>
              </div>
            </form>

            <div className="mt-8 flex items-center justify-between px-4">
              <span />
              <p className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                Local Time: <span>{clock}</span>
              </p>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter variant="dark" />
    </div>
  );
}
