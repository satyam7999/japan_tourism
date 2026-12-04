"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mountain, Train, ArrowUpRight, CheckCircle2, X } from "lucide-react";
import { JOURNEY_PLANS, type JourneyPlan } from "@/data/japanData";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function JourneyCuratorSection() {
  const [selectedPlanId, setSelectedPlanId] = useState<JourneyPlan["id"]>("7d");
  const [modalOpen, setModalOpen] = useState(false);

  // Consultation form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [seasonPref, setSeasonPref] = useState("Autumn · Momiji");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const activePlan =
    JOURNEY_PLANS.find((p) => p.id === selectedPlanId) ?? JOURNEY_PLANS[0];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; email?: string } = {};

    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = "Please enter your full name.";
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  const resetModal = () => {
    setModalOpen(false);
    setTimeout(() => {
      setSubmitted(false);
      setErrors({});
    }, 300);
  };

  return (
    <>
      <section
        id="journeys"
        className="relative border-t border-white/[0.08] bg-[#0E1013] px-6 py-24 sm:py-32 lg:px-20"
      >
        <div className="mx-auto max-w-[1280px]">
          {/* Section Header + Itinerary Toggle */}
          <div className="flex flex-col justify-between gap-8 border-b border-white/[0.08] pb-10 lg:flex-row lg:items-end">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-[#B83B2A]" />
                <span className="font-mono text-[10px] tracking-[0.3em] text-[#C8A97E] uppercase">
                  06 · INTERACTIVE JOURNEY CURATOR
                </span>
              </div>
              <h2 className="font-serif text-4xl font-light tracking-tight text-[#F2EFE9] sm:text-5xl">
                Curated Rail & Ridge Routes
              </h2>
            </div>

            {/* 7 / 10 / 14 Day Selector */}
            <div
              role="tablist"
              aria-label="Select itinerary duration"
              className="flex flex-wrap gap-2"
            >
              {JOURNEY_PLANS.map((plan) => {
                const active = plan.id === selectedPlanId;
                return (
                  <button
                    key={plan.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedPlanId(plan.id)}
                    className={`relative border px-5 py-3 text-left transition-colors ${
                      active
                        ? "border-[#C8A97E]/70 bg-[#16191E] text-[#F2EFE9]"
                        : "border-white/10 bg-transparent text-[#9A9E9F] hover:border-white/25 hover:text-[#F2EFE9]"
                    }`}
                  >
                    <span className="block font-mono text-[10px] tracking-[0.25em] text-[#C8A97E]">
                      {plan.durationLabel}
                    </span>
                    <span className="mt-0.5 block font-serif text-lg">
                      {plan.title}
                    </span>
                    {active && (
                      <motion.span
                        layoutId="journeyTabBorder"
                        className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#C8A97E]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Plan Overview Banner */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activePlan.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10"
            >
              <div className="mb-10 grid gap-6 border border-white/[0.08] bg-[#16191E]/60 p-6 sm:grid-cols-4 sm:items-center lg:p-8">
                <div className="sm:col-span-2">
                  <span className="font-mono text-[10px] tracking-[0.26em] text-[#C8A97E] uppercase">
                    {activePlan.pace}
                  </span>
                  <h3 className="mt-1 font-serif text-2xl font-light text-[#F2EFE9] sm:text-3xl">
                    {activePlan.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#9A9E9F]">
                    {activePlan.subtitle}
                  </p>
                </div>

                <div>
                  <span className="block font-mono text-[10px] tracking-[0.22em] text-[#9A9E9F] uppercase">
                    TOTAL RAIL DISTANCE
                  </span>
                  <span className="mt-1 block font-mono text-lg text-[#F2EFE9]">
                    {activePlan.totalDistance}
                  </span>
                </div>

                <div>
                  <span className="block font-mono text-[10px] tracking-[0.22em] text-[#9A9E9F] uppercase">
                    PEAK ELEVATION
                  </span>
                  <span className="mt-1 block font-mono text-lg text-[#C8A97E]">
                    {activePlan.maxElevation}
                  </span>
                </div>
              </div>

              {/* Minimalist Day-by-Day Vertical Timeline */}
              <div className="relative space-y-6 pl-6 before:absolute before:top-3 before:bottom-3 before:left-[7px] before:w-[1px] before:bg-white/10 sm:pl-10">
                {activePlan.days.map((item) => (
                  <div
                    key={item.day}
                    className="group relative border border-white/[0.08] bg-[#16191E]/40 p-6 transition-colors hover:border-[#C8A97E]/40 sm:p-7"
                  >
                    {/* Timeline Node Dot */}
                    <span
                      aria-hidden="true"
                      className="absolute top-8 -left-[25px] h-2.5 w-2.5 rounded-full border border-[#C8A97E] bg-[#0E1013] transition-colors group-hover:bg-[#C8A97E] sm:-left-[41px]"
                    />

                    <div className="flex flex-col justify-between gap-4 border-b border-white/[0.06] pb-4 md:flex-row md:items-center">
                      <div className="flex flex-wrap items-baseline gap-4">
                        <span className="font-mono text-xs tracking-[0.25em] text-[#C8A97E]">
                          {item.day}
                        </span>
                        <h4 className="font-serif text-2xl font-light text-[#F2EFE9]">
                          {item.title}
                        </h4>
                        <span className="font-serif text-base text-[#9A9E9F]/60">
                          {item.kanji}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 font-mono text-[10px] tracking-[0.18em] text-[#9A9E9F]">
                        <span className="inline-flex items-center gap-1.5">
                          <Mountain className="h-3.5 w-3.5 text-[#C8A97E]" strokeWidth={1.25} />
                          {item.elevation} · {item.distance}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[#F2EFE9]/80">
                          <Train className="h-3.5 w-3.5 text-[#C8A97E]" strokeWidth={1.25} />
                          {item.railLeg}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                      <p className="max-w-3xl text-xs leading-relaxed text-[#9A9E9F] sm:text-sm">
                        {item.description}
                      </p>
                      <span className="shrink-0 font-mono text-[10px] tracking-[0.2em] text-[#F2EFE9]/60 uppercase">
                        {item.location}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Consultation CTA */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 border border-[#C8A97E]/25 bg-[#16191E]/50 p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="font-mono text-[10px] tracking-[0.28em] text-[#C8A97E] uppercase">
                BESPOKE ARCHIPELAGO PLANNING
              </p>
              <p className="mt-2 font-serif text-2xl font-light text-[#F2EFE9]">
                Tailor this {activePlan.durationLabel.toLowerCase()} blueprint with our
                Kyoto & Tokyo specialists.
              </p>
            </div>

            <MagneticButton
              onClick={() => setModalOpen(true)}
              className="group inline-flex shrink-0 items-center gap-3 border border-[#C8A97E] bg-[#C8A97E]/10 px-6 py-3.5 font-mono text-[11px] tracking-[0.24em] text-[#F2EFE9] uppercase transition-colors hover:bg-[#C8A97E] hover:text-[#0E1013]"
            >
              <span>Reserve Private Consultation</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.25}
              />
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* Private Consultation Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1013]/80 px-4 backdrop-blur-md"
            onClick={resetModal}
            role="dialog"
            aria-modal="true"
            aria-label="Reserve Private Consultation"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg border border-white/15 bg-[#16191E] p-6 sm:p-9"
            >
              <div className="flex items-start justify-between border-b border-white/10 pb-4">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.26em] text-[#C8A97E] uppercase">
                    CONCIERGE DESK · {activePlan.durationLabel}
                  </span>
                  <h3 className="mt-1 font-serif text-3xl font-light text-[#F2EFE9]">
                    Private Consultation
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={resetModal}
                  aria-label="Close consultation modal"
                  className="flex h-8 w-8 items-center justify-center border border-white/15 text-[#9A9E9F] transition-colors hover:border-[#C8A97E] hover:text-[#F2EFE9]"
                >
                  <X className="h-4 w-4" strokeWidth={1.25} />
                </button>
              </div>

              {submitted ? (
                <div className="py-10 text-center">
                  <CheckCircle2
                    className="mx-auto h-10 w-10 text-[#C8A97E]"
                    strokeWidth={1.25}
                  />
                  <h4 className="mt-4 font-serif text-2xl text-[#F2EFE9]">
                    Inquiry Received
                  </h4>
                  <p className="mx-auto mt-3 max-w-sm text-xs leading-relaxed text-[#9A9E9F]">
                    Thank you, {name}. Our Kyoto travel curator has logged your{" "}
                    {activePlan.title} ({seasonPref}) request and will respond to{" "}
                    <span className="text-[#F2EFE9]">{email}</span> within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={resetModal}
                    className="mt-7 border border-[#C8A97E]/60 px-6 py-2.5 font-mono text-[10px] tracking-[0.24em] text-[#F2EFE9] uppercase hover:bg-[#C8A97E] hover:text-[#0E1013]"
                  >
                    RETURN TO SITE
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div>
                    <label
                      htmlFor="consult-name"
                      className="block font-mono text-[10px] tracking-[0.22em] text-[#9A9E9F] uppercase"
                    >
                      FULL NAME *
                    </label>
                    <input
                      id="consult-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Kenji Takahashi"
                      className="mt-2 w-full border-b border-white/20 bg-transparent py-2 text-sm text-[#F2EFE9] placeholder-[#9A9E9F]/40 focus:border-[#C8A97E] focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 font-mono text-[10px] text-[#B83B2A]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="consult-email"
                      className="block font-mono text-[10px] tracking-[0.22em] text-[#9A9E9F] uppercase"
                    >
                      EMAIL ADDRESS *
                    </label>
                    <input
                      id="consult-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="traveler@domain.com"
                      className="mt-2 w-full border-b border-white/20 bg-transparent py-2 text-sm text-[#F2EFE9] placeholder-[#9A9E9F]/40 focus:border-[#C8A97E] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 font-mono text-[10px] text-[#B83B2A]">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="consult-season"
                      className="block font-mono text-[10px] tracking-[0.22em] text-[#9A9E9F] uppercase"
                    >
                      PREFERRED SEASON
                    </label>
                    <select
                      id="consult-season"
                      value={seasonPref}
                      onChange={(e) => setSeasonPref(e.target.value)}
                      className="mt-2 w-full border-b border-white/20 bg-[#16191E] py-2 text-sm text-[#F2EFE9] focus:border-[#C8A97E] focus:outline-none"
                    >
                      <option value="Spring · Sakura">Spring · Sakura (Haru)</option>
                      <option value="Summer · Emerald">Summer · Emerald (Natsu)</option>
                      <option value="Autumn · Momiji">Autumn · Momiji (Aki)</option>
                      <option value="Winter · Snow">Winter · Snow (Fuyu)</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="consult-notes"
                      className="block font-mono text-[10px] tracking-[0.22em] text-[#9A9E9F] uppercase"
                    >
                      ARCHITECTURAL OR CULINARY INTERESTS
                    </label>
                    <textarea
                      id="consult-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Private ryokan stays, Tadao Ando islands, alpine treks..."
                      className="mt-2 w-full resize-none border-b border-white/20 bg-transparent py-2 text-sm text-[#F2EFE9] placeholder-[#9A9E9F]/40 focus:border-[#C8A97E] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full border border-[#C8A97E] bg-[#C8A97E]/15 py-3.5 font-mono text-[11px] tracking-[0.26em] text-[#F2EFE9] uppercase transition-colors hover:bg-[#C8A97E] hover:text-[#0E1013]"
                  >
                    SUBMIT REQUEST
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
