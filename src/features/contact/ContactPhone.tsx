"use client";

import { useEffect, useRef, useState } from "react";
import { CatHead, CatPaw } from "@/components/cat/PeekingCat";
import ContactInfo from "./ContactInfo";
import PhoneChat from "./PhoneChat";
import "./phone.css";

/** Contact in game view: the phone comes up and buzzes, like a mission call. */
export default function ContactPhone() {
  const section = useRef<HTMLElement>(null);
  const [up, setUp] = useState(true); // up from the start, so it also works without JavaScript
  const [gaze, setGaze] = useState({ x: -0.3, y: 0.7 });

  useEffect(() => {
    const el = section.current;
    if (!el || el.getBoundingClientRect().top < window.innerHeight) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setUp(false);
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setUp(true);
        seen.disconnect();
      },
      { rootMargin: "0px 0px -40% 0px" },
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  return (
    <section
      ref={section}
      id="contact"
      aria-label="Contact"
      className="relative overflow-hidden bg-bg pb-24 pt-16 font-body lg:-scroll-mt-20 lg:flex lg:min-h-[100svh] lg:items-center lg:pb-12 lg:pt-[104px]"
      onPointerMove={(event) => {
        const box = section.current?.getBoundingClientRect();
        if (box) setGaze({ x: ((event.clientX - box.left) / box.width) * 2 - 1.5, y: Math.min(1, ((event.clientY - box.top) / box.height) * 2 - 0.5) });
      }}
    >
      <div className="relative mx-auto grid w-[min(1240px,100%-40px)] items-center gap-x-16 gap-y-28 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div><ContactInfo hint="Pick a mission on the phone, and it writes the first message for you." /></div>
        <div className="relative mx-auto lg:mt-20">
          <div aria-hidden="true" className="phone-disc" />
          <div className="phone-hold" data-up={up}>
            <div aria-hidden="true" className="phone-cat"><CatHead lookX={Math.max(-1, Math.min(1, gaze.x))} lookY={gaze.y} /></div>
            <div className="phone">
              <PhoneChat />
            </div>
            <span aria-hidden="true" className="phone-paw phone-paw-left"><CatPaw /></span>
            <span aria-hidden="true" className="phone-paw phone-paw-right"><CatPaw /></span>
          </div>
        </div>
      </div>
    </section>
  );
}
