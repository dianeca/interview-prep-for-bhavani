"use client";

import { useState } from "react";
import questions from "./questions.json";

const CATEGORY_LABELS: Record<string, string> = {
  "transition-story": "Transition Story",
  strengths: "Strengths",
  leadership: "Leadership",
  failure: "Failure & Growth",
  motivation: "Motivation",
  "culture-fit": "Culture Fit",
};

export default function Home() {
  const [current, setCurrent] = useState<(typeof questions)[number] | null>(
    null
  );
  const [spin, setSpin] = useState(0);
  const [burst, setBurst] = useState(0);

  function nextQuestion() {
    let pick = questions[Math.floor(Math.random() * questions.length)];
    if (questions.length > 1 && current) {
      while (pick.id === current.id) {
        pick = questions[Math.floor(Math.random() * questions.length)];
      }
    }
    setCurrent(pick);
    setSpin((s) => s + 1);
    setBurst((b) => b + 1);
  }

  return (
    <div className="min-h-screen bg-[#0b0b12] text-white flex flex-col items-center px-6 py-16 relative overflow-hidden">
      <div className="pointer-events-none absolute -top-32 -right-32 w-96 h-96 rounded-full bg-orange-500 opacity-30 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-pink-600 opacity-30 blur-[120px]" />

      <main className="relative z-10 w-full max-w-2xl flex flex-col items-center text-center">
        <span className="uppercase tracking-[0.3em] text-xs font-semibold text-orange-400 mb-4">
          Tech Sales Interview Prep
        </span>
        <h1 className="text-5xl sm:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-orange-400 via-pink-500 to-yellow-300">
          Hi Bhavani — let&apos;s practice.
        </h1>
        <p className="mt-5 text-lg text-white/70 max-w-lg">
          10 questions, built for Tech Sales. Click the button when you&apos;re
          ready.
        </p>

        <button
          onClick={nextQuestion}
          className="mt-10 px-10 py-5 rounded-full text-lg font-bold bg-gradient-to-r from-orange-500 to-pink-600 shadow-[0_0_40px_rgba(249,115,22,0.4)] hover:scale-105 active:scale-95 transition-transform duration-150"
        >
          Give me a question
        </button>

        {current && (
          <div
            key={spin}
            className="mt-10 w-full rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm p-8 text-left animate-[fadeSlideUp_0.45s_ease-out]"
          >
            <span className="inline-block px-3 py-1 rounded-full bg-orange-500/20 text-orange-300 text-xs font-semibold uppercase tracking-wide mb-4">
              {CATEGORY_LABELS[current.category] ?? current.category}
            </span>
            <p className="text-2xl font-semibold leading-snug">
              {current.question}
            </p>
            <p className="mt-4 text-white/60 text-sm leading-relaxed">
              💡 {current.tip}
            </p>
          </div>
        )}
      </main>

      {burst > 0 && (
        <span
          key={burst}
          className="pointer-events-none fixed left-[-5%] bottom-[-5%] z-40 text-7xl animate-[zoomAcross_800ms_ease-out_forwards]"
        >
          ⭐
        </span>
      )}

      <a
        href="https://buildbeautifully.lovable.app/"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-2 right-3 z-50 text-[11px] opacity-70 hover:opacity-100 px-2 py-1 bg-white/40 backdrop-blur-sm rounded-md no-underline text-current transition-opacity"
      >
        Learn how to build sites and apps like this with{" "}
        <span className="underline">Build Beautifully</span>
      </a>

      <style>{`
        @keyframes fadeSlideUp {
          from {
            opacity: 0;
            transform: translateY(16px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes zoomAcross {
          0% {
            opacity: 1;
            transform: translate(0, 0) scale(0.5);
          }
          80% {
            opacity: 1;
          }
          100% {
            opacity: 0;
            transform: translate(110vw, -110vh) scale(1.4);
          }
        }
      `}</style>
    </div>
  );
}
