import React from "react";
import { HeroBackground } from "./HeroBackground";
import { CalBookingButton } from "@/components/sections/CalBookingButton";

export function HeroSection() {
  return (
    <section
      className="hero hero--clean hz-hero"
      aria-labelledby="hero-h"
    >
      <HeroBackground />
      <div className="wrap">
        <div className="hero-text hero-clean">
          <h1 id="hero-h">
            Tell us the problem.
            <br />
            We&apos;ll handle the rest.
          </h1>
          <p className="hero__lead">
            Websites, AI chatbots, and custom business software.
          </p>
          <div className="hero-clean__cta">
            <CalBookingButton />
          </div>
        </div>
      </div>
    </section>
  );
}
