import React from "react";
import {
  ArrowUpRight,
  Download,
  Mail,
  BriefcaseBusiness,
} from "lucide-react";

import {
  FaInstagram,
  FaYoutube,
  FaLinkedin,
} from "react-icons/fa";
import portfolio from "../data/portfolio";

const socialLinks = [
 { label: "YouTube", href: portfolio.socials.youtube, icon: FaYoutube },
{ label: "Instagram", href: portfolio.socials.instagram, icon: FaInstagram },
{ label: "LinkedIn", href: portfolio.socials.linkedin, icon: FaLinkedin },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/10"
    >
      <div className="absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-violet-600/20 blur-3xl" />
      <div className="absolute right-0 top-20 h-72 w-72 rounded-full bg-fuchsia-500/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-4 py-14 md:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
        <div className="max-w-2xl">
          <p className="mb-4 text-xs uppercase tracking-[0.35em] text-violet-300/80">
            Video Editor Portfolio
          </p>

          <p className="mb-4 text-lg text-white/85">Hi, I&apos;m</p>

          <h1 className="text-5xl font-semibold leading-none tracking-tight text-white md:text-7xl">
            {portfolio.name}
          </h1>

          <p className="mt-5 text-2xl font-semibold text-white/90 md:text-3xl">
            {portfolio.role}
          </p>

          <p className="mt-6 max-w-xl text-base leading-8 text-white/65 md:text-lg">
            {portfolio.tagline}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-2xl bg-violet-500 px-5 py-3 font-medium text-white transition hover:bg-violet-400"
            >
              View My Work <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href={portfolio.resume}
              className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-5 py-3 font-medium text-white/85 transition hover:bg-white/10"
            >
              Download CV <Download className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-8">
            <p className="mb-4 text-sm text-white/60">Find me on</p>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map(({ label, href, icon: Icon }) => {
                if (!href) return null;

                return (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/5 text-white/80 transition hover:-translate-y-0.5 hover:bg-white/10 hover:text-white"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="relative flex items-center justify-center">
          <div className="absolute inset-0 mx-auto h-[430px] w-[430px] rounded-full bg-violet-700/25 blur-3xl" />

          <div className="relative w-full max-w-[470px]">
            <div className="absolute left-1/2 top-14 h-80 w-80 -translate-x-1/2 rounded-full border border-violet-500/15 bg-violet-500/20 blur-[2px]" />

            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-4 shadow-2xl shadow-black/30">
              <div className="aspect-[4/5] overflow-hidden rounded-[1.4rem] bg-[#0b0b16]">
                <img
                  src={portfolio.heroImage}
                  alt={portfolio.name}
                  className="h-full w-full object-cover object-center"
                />
              </div>

              <div className="absolute right-5 top-8 space-y-4">
                {["Pr", "Ae", "Ps"].map((tool) => (
                  <div
                    key={tool}
                    className="grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-black/45 text-lg font-semibold text-violet-200 backdrop-blur"
                  >
                    {tool}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              {[
                { label: "Experience", value: portfolio.experience },
                { label: "Location", value: portfolio.location },
                { label: "Availability", value: portfolio.availability },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-center"
                >
                  <div className="mb-1 flex items-center justify-center gap-2 text-xs text-white/50">
                    <BriefcaseBusiness className="h-3.5 w-3.5" />
                    {item.label}
                  </div>
                  <div className="text-sm font-medium text-white/85">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}