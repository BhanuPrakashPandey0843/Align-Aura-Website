"use client";

import React from "react";
import { motion } from "framer-motion";

type TestimonialItem = {
  text: string;
  name: string;
  role: string;
  img: string;
};

const testimonials: TestimonialItem[] = [
  {
    text: "A gentle rhythm of clarity and calm that stays with me.",
    name: "Sarah M.",
    role: "Client",
    img: "https://i.pravatar.cc/100?img=1",
  },
  {
    text: "There is a quiet elegance in every guidance session.",
    name: "James K.",
    role: "Client",
    img: "https://i.pravatar.cc/100?img=2",
  },
  {
    text: "It feels grounded, intentional, and beautifully personal.",
    name: "Priya S.",
    role: "Client",
    img: "https://i.pravatar.cc/100?img=3",
  },
  {
    text: "A refined space for reflection and renewal.",
    name: "David R.",
    role: "Client",
    img: "https://i.pravatar.cc/100?img=4",
  },
  {
    text: "The experience feels calm, elevated, and deeply reassuring.",
    name: "Maria L.",
    role: "Client",
    img: "https://i.pravatar.cc/100?img=5",
  },
  {
    text: "A thoughtful presence that brings clarity without noise.",
    name: "William T.",
    role: "Client",
    img: "https://i.pravatar.cc/100?img=6",
  },
];

const Card = ({ t }: { t: TestimonialItem }) => (
  <div className="w-[250px] rounded-[18px] border border-border/80 bg-white/60 p-4 text-foreground shadow-[0_8px_24px_rgba(17,32,29,0.03)] backdrop-blur-[2px] sm:w-[280px]">
    <p className="font-sans text-[15px] leading-relaxed text-muted-foreground">“{t.text}”</p>
    <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
      <div className="flex items-center gap-3">
        <img src={t.img} alt={t.name} className="h-8 w-8 rounded-full border border-border object-cover" />
        <div>
          <p className="font-sans text-sm font-medium text-foreground">{t.name}</p>
        </div>
      </div>
      <span className="font-sans text-[9px] uppercase tracking-[0.18em] text-accent/80">{t.role}</span>
    </div>
  </div>
);

const Testimonial = () => {
  const repeatedTestimonials = [...testimonials, ...testimonials, ...testimonials];

  return (
    <section className="relative w-full overflow-hidden bg-background-alt px-6 py-20 md:px-12 font-sans">
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(37,171,142,0.08),transparent_60%)]" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl gap-12 md:grid-cols-[0.9fr_1.1fr] md:items-center">
        <div className="flex flex-col justify-center">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-accent/30 bg-accent/[0.06] px-4 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-accent">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
            Testimonials
          </span>
          <h2 className="mt-5 font-heading text-3xl leading-tight text-foreground md:text-[44px]">
            What clients are saying
          </h2>
          <p className="mt-4 max-w-md font-sans text-base leading-relaxed text-muted-foreground md:text-lg">
            Real reflections from people who found more clarity, calm, and direction through Align Aura.
          </p>
        </div>

        <div className="relative flex h-[360px] justify-center gap-6 overflow-hidden">
          <div className="absolute left-0 top-0 z-20 h-12 w-full bg-gradient-to-b from-background-alt to-transparent"></div>
          <div className="absolute bottom-0 left-0 z-20 h-12 w-full bg-gradient-to-t from-background-alt to-transparent"></div>

          <motion.div
            className="flex flex-col gap-6"
            animate={{ y: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, duration: 28, ease: "linear" }}
          >
            {repeatedTestimonials.map((t, idx) => (
              <Card key={`left-${idx}`} t={t} />
            ))}
          </motion.div>

          <motion.div
            className="flex flex-col gap-6"
            animate={{ y: ["-50%", "0%"] }}
            transition={{ repeat: Infinity, duration: 28, ease: "linear" }}
          >
            {repeatedTestimonials.map((t, idx) => (
              <Card key={`right-${idx}`} t={t} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export function Testimonials() {
  return <Testimonial />;
}

export default Testimonial;
