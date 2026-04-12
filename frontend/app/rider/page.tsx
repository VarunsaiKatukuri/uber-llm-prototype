"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  riderSurgePricing,
  riderCancellationAdvice,
  riderMultiStopTrip,
} from "@/lib/api";
import AIResponseCard from "@/components/AIResponseCard";
import { parseAIResponse } from "@/lib/parseResponse";

export default function RiderPage() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState("");
  const [parsedResponse, setParsedResponse] = useState<any>(null);

  const quickPrompts = [
    "Why is surge high in Gachibowli right now?",
    "Can I cancel this ride for free?",
    "How much extra does multi-stop add?",
    "Should I wait 10 minutes before booking?",
    "Will rain increase my fare this morning?",
  ];

  const detectScenario = (text: string) => {
    const lower = text.toLowerCase();

    if (
      lower.includes("cancel") ||
      lower.includes("cancellation") ||
      lower.includes("free cancel")
    ) {
      return "cancellation";
    }

    if (
      lower.includes("multi-stop") ||
      lower.includes("multi stop") ||
      lower.includes("stops") ||
      lower.includes("extra stop")
    ) {
      return "multi_stop";
    }

    return "surge";
  };

  const handleAsk = async (prompt?: string) => {
    const finalQuery = prompt || query;
    if (!finalQuery.trim()) return;

    setLoading(true);
    setResponse("");
    setParsedResponse(null);

    try {
      const scenario = detectScenario(finalQuery);
      let data;

      if (scenario === "cancellation") {
        data = await riderCancellationAdvice(finalQuery, {});
      } else if (scenario === "multi_stop") {
        data = await riderMultiStopTrip(finalQuery, {});
      } else {
        data = await riderSurgePricing(finalQuery, {});
      }

      const finalText =
        data?.response ||
        data?.answer ||
        JSON.stringify(data, null, 2) ||
        "No response received from backend.";

      setResponse(finalText);
      setParsedResponse(parseAIResponse(finalText));
    } catch (error: any) {
      console.error("Rider API error:", error);
      const errorText =
        error?.response?.data?.detail ||
        "Something went wrong while contacting Rider AI.";

      setResponse(errorText);
      setParsedResponse(parseAIResponse(errorText));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white">
      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-8 py-4 border-b border-gray-800">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push("/")}
            className="text-sm text-gray-400 hover:text-green-400 transition"
          >
            ← Back
          </button>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-black text-green-400">UBER</span>
            <span className="text-xs bg-green-400 text-black font-bold px-2 py-1 rounded-full">
              LLM
            </span>
          </div>
        </div>
        <span className="text-gray-400 text-sm">Rider AI Assistant</span>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* HERO */}
        <div className="mb-10">
          <div className="text-green-400 text-sm font-semibold tracking-widest uppercase mb-3">
            Persona: Rider
          </div>
          <h1 className="text-4xl md:text-5xl font-black leading-tight mb-4">
            Ride Smarter.<br />
            <span className="text-green-400">Pay Smarter.</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl">
            Understand surge pricing, get cancellation advice, estimate
            multi-stop fare impact, and make better booking decisions with
            AI powered by Uber-specific retrieval.
          </p>
        </div>

        {/* TOP INSIGHT CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
            <div className="text-sm text-gray-400 mb-2">Current Surge Status</div>
            <div className="text-3xl font-black text-green-400 mb-2">1.6x</div>
            <p className="text-sm text-gray-400">
              Higher than usual due to office-hour demand and lower nearby captain supply.
            </p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
            <div className="text-sm text-gray-400 mb-2">Expected Wait Time</div>
            <div className="text-3xl font-black text-green-400 mb-2">4 min</div>
            <p className="text-sm text-gray-400">
              Wait time is moderate in your area with active captains nearby.
            </p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
            <div className="text-sm text-gray-400 mb-2">Weather Impact</div>
            <div className="text-3xl font-black text-green-400 mb-2">Medium</div>
            <p className="text-sm text-gray-400">
              Light rain or post-rain conditions may increase ride demand temporarily.
            </p>
          </div>
        </div>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT SIDE */}
          <div className="lg:col-span-2 space-y-8">
            {/* ASK BOX */}
            <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold">Ask Rider AI</h2>
                  <p className="text-gray-400 text-sm mt-1">
                    Ask about fares, cancellations, trip planning or surge logic.
                  </p>
                </div>
                <div className="text-4xl">🧑</div>
              </div>

              <textarea
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Example: Why is fare high in Hitech City right now?"
                className="w-full bg-black border border-gray-700 rounded-2xl p-4 text-white placeholder:text-gray-500 outline-none focus:border-green-400 min-h-[140px] resize-none"
              />

              <div className="flex flex-wrap gap-3 mt-4">
                {quickPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => {
                      setQuery(prompt);
                      handleAsk(prompt);
                    }}
                    className="text-xs bg-gray-800 hover:bg-gray-700 text-green-400 px-4 py-2 rounded-full transition"
                  >
                    {prompt}
                  </button>
                ))}
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => handleAsk()}
                  disabled={loading}
                  className="bg-green-400 hover:bg-green-300 text-black font-bold px-6 py-3 rounded-xl transition disabled:opacity-50"
                >
                  {loading ? "Thinking..." : "Ask Rider AI →"}
                </button>
              </div>
            </div>

            {/* AI RESPONSE */}
            <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6 min-h-[320px]">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold">AI Ride Insight</h2>
                  <p className="text-gray-400 text-sm mt-1">
                    Grounded answer using contextual mobility intelligence.
                  </p>
                </div>
                <span className="text-green-400 text-sm font-semibold">
                  RAG Powered
                </span>
              </div>

              {!response && !loading && (
                <div className="text-gray-500 border border-dashed border-gray-700 rounded-2xl p-8 h-[220px] flex items-center justify-center text-center">
                  Ask a ride-related question to get a contextual explanation here.
                </div>
              )}

              {loading && (
                <div className="h-[220px] flex flex-col items-center justify-center text-center">
                  <div className="w-12 h-12 border-4 border-green-400 border-t-transparent rounded-full animate-spin mb-4" />
                  <p className="text-gray-400">
                    Rider AI is analyzing pricing, traffic, weather and demand...
                  </p>
                </div>
              )}

              {response && !loading && parsedResponse && (
                <AIResponseCard {...parsedResponse} />
              )}
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="space-y-6">
            {/* SUPPORT CONTEXT */}
            <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6">
              <h3 className="text-xl font-bold mb-4">Supporting Context</h3>
              <div className="space-y-4">
                <div className="bg-black border border-gray-800 rounded-2xl p-4">
                  <div className="text-sm font-semibold text-green-400 mb-1">
                    🌧 Weather
                  </div>
                  <p className="text-sm text-gray-400">
                    Post-rain conditions usually increase morning ride demand.
                  </p>
                </div>

                <div className="bg-black border border-gray-800 rounded-2xl p-4">
                  <div className="text-sm font-semibold text-green-400 mb-1">
                    🚦 Traffic
                  </div>
                  <p className="text-sm text-gray-400">
                    Congestion around office corridors can increase ETA and fare.
                  </p>
                </div>

                <div className="bg-black border border-gray-800 rounded-2xl p-4">
                  <div className="text-sm font-semibold text-green-400 mb-1">
                    🏢 Demand Signal
                  </div>
                  <p className="text-sm text-gray-400">
                    Office timing and event dispersal often trigger temporary surge.
                  </p>
                </div>
              </div>
            </div>

            {/* QUICK USE CASES */}
            <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6">
              <h3 className="text-xl font-bold mb-4">What Rider AI Can Help With</h3>
              <div className="space-y-3">
                {[
                  "💰 Understand surge pricing",
                  "❌ Check cancellation rules",
                  "🗺 Plan multi-stop rides",
                  "⏱ Find better booking time",
                  "🌧 Understand weather fare impact",
                  "📍 Compare ride timing decisions",
                ].map((item) => (
                  <div
                    key={item}
                    className="bg-black border border-gray-800 rounded-2xl px-4 py-3 text-sm text-gray-300"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* SMART TIP */}
            <div className="bg-gradient-to-r from-green-900 to-green-800 border border-green-500 rounded-3xl p-6">
              <div className="text-xs text-green-300 font-bold uppercase tracking-widest mb-2">
                Smart Rider Tip
              </div>
              <h3 className="text-xl font-bold mb-2">
                Shift pickup slightly to reduce fare
              </h3>
              <p className="text-sm text-gray-200 leading-7">
                Booking from a less congested nearby pickup point can sometimes
                reduce wait time and lower effective surge impact.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}