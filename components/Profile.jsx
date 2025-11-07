"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Profile() {
  const textRef = useRef(null);

  useEffect(() => {
    if (textRef.current) {
      gsap.fromTo(
        textRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, ease: "power2.out" }
      );
    }
  }, []);

  return (
    <div className="relative z-50 mx-auto max-w-3xl px-6 py-12 text-center text-[var(--foreground)]">
      <h2 className="mb-8 text-center text-2xl font-bold text-[var(--foreground)] md:text-3xl">
        My Profile
      </h2>
      <div ref={textRef} className="text-base leading-relaxed md:text-lg">
        As a highly motivated and passionate graduate in Web / Mobile
        Applications Development, I am seeking to build a career in the
        Information Technology industry.I am able to work independently or as
        part of a team and can deliver tasks on time even under pressure.
        Additionally, I communicate effectively with Information Technology
        managers and colleagues in a professional setting.
      </div>
    </div>
  );
}
