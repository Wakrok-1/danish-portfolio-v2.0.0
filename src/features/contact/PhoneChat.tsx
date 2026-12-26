"use client";

import { useEffect, useRef, useState } from "react";
import { emailLink, missions, whatsappLink, type Mission } from "@/data/contact";

const THINKING = 850;

/** The chat on the phone: pick a mission, get a first message, choose how to send it. */
export default function PhoneChat() {
  const [mission, setMission] = useState<Mission | null>(null);
  const [answered, setAnswered] = useState(false);
  const [time, setTime] = useState("");
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tell = () => setTime(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false }));
    tell();
    const clock = setInterval(tell, 20_000);
    return () => clearInterval(clock);
  }, []);

  useEffect(() => {
    if (!mission) return;
    const timer = setTimeout(() => setAnswered(true), THINKING);
    return () => clearTimeout(timer);
  }, [mission]);

  // Keep the newest message in view, without moving the page
  useEffect(() => {
    const list = end.current?.parentElement;
    list?.scrollTo({ top: list.scrollHeight, behavior: "smooth" });
  }, [mission, answered]);

  const again = () => {
    setMission(null);
    setAnswered(false);
  };

  return (
    <div className="phone-screen flex h-full flex-col">
      <div aria-hidden="true" className="flex justify-between px-6 pt-3 text-sm font-semibold">
        <span>{time || "\u00a0"}</span>
        <span className="flex items-end gap-[3px] pb-1">{[5, 8, 11, 14].map((h) => <i key={h} className="w-[3px] rounded-sm bg-current" style={{ height: h }} />)}</span>
      </div>
      <div className="flex items-center gap-3 border-b border-white/15 px-5 pb-3 pt-2">
        <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-full bg-[#a78bfa] font-heading font-bold text-[#130b2b]">DR</span>
        <p className="leading-tight">
          <span className="block font-semibold">Danish Raimi</span>
          <span className="text-sm text-white/75">Player 1</span>
        </p>
      </div>

      <div className="phone-list flex-1 space-y-2.5 overflow-y-auto px-4 py-4" aria-live="polite">
        <p className="bubble">You made it to the end. Thanks for playing!</p>
        <p className="bubble" style={{ animationDelay: "0.35s" }}>So, what is the mission?</p>
        {mission && <p className="bubble bubble-me">{mission.message}</p>}
        {mission && !answered && <p className="bubble bubble-dots" aria-label="Danish is typing"><i /><i /><i /></p>}
        {mission && answered && <p className="bubble">{mission.reply}</p>}
        <div ref={end} />
      </div>

      <div className="space-y-2 p-4 pt-1">
        {!mission && missions.map((m) => (
          <button key={m.id} type="button" onClick={() => setMission(m)} className="phone-choice">{m.label}</button>
        ))}
        {mission && (
          <>
            <a href={whatsappLink(mission)} target="_blank" rel="noopener noreferrer" className="phone-choice phone-main">Send on WhatsApp</a>
            <a href={emailLink(mission)} className="phone-choice">Send by email</a>
            <button type="button" onClick={again} className="min-h-[36px] w-full text-sm text-white/80 underline underline-offset-4">Pick another mission</button>
          </>
        )}
      </div>
    </div>
  );
}
