import React from "react";
import {
  User,
  MapPin,
  Mail,
  Briefcase,
  Clock3,
  Sparkles,
} from "lucide-react";
import portfolio from "../data/portfolio";

const infoCards = [
  { label: "Name", value: portfolio.name, icon: User },
  { label: "Age", value: portfolio.age, icon: Clock3 },
  { label: "Location", value: portfolio.location, icon: MapPin },
  { label: "Experience", value: portfolio.experience, icon: Briefcase },
  { label: "Availability", value: portfolio.availability, icon: Sparkles },
  { label: "Email", value: portfolio.email, icon: Mail },
];

export default function About() {
  return (
    <section id="about" className="border-b border-white/10">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:py-20">
        <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-4">
          <img
            src={portfolio.aboutImage}
            alt={portfolio.name}
            className="h-full min-h-[360px] w-full rounded-[1.5rem] object-cover"
          />
        </div>

        <div>
          <p className="mb-3 text-xs uppercase tracking-[0.35em] text-violet-300/80">
            About Me
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-white md:text-5xl">
            Who I am
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-8 text-white/65 md:text-lg">
            {portfolio.tagline} I focus on clean pacing, strong storytelling,
            premium finishing, and visuals that hold attention.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {infoCards.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <div className="mb-2 flex items-center gap-2 text-violet-300">
                    <Icon className="h-4 w-4" />
                    <span className="text-sm">{item.label}</span>
                  </div>
                  <div className="text-white/85">{item.value}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}