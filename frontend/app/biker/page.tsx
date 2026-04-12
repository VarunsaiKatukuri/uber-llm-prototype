"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  bikerSmartDelivery,
  bikerUnresponsiveCustomer,
  bikerEarningsZone,
} from "@/lib/api";
import AIResponseCard from "@/components/AIResponseCard";
import { parseAIResponse } from "@/lib/parseResponse";

export default function BikerPage() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState("");
  const [parsedResponse, setParsedResponse] = useState<any>(null);

  const quickPrompts = [
    "Which zone has the highest delivery demand right now?",
    "What’s the fastest route from Madhapur to Hitech City?",
    "What should I do if customer is not answering?",
    "Will rain affect delivery timings this evening?",
    "Where should I position myself for lunch rush?",
  ];

  const detectScenario = (text: string) => {
    const lower = text.toLowerCase();

    if (
      lower.includes("customer") ||
      lower.includes("not answering") ||
      lower.includes("not responding") ||
      lower.includes("call not answered")
    ) {
      return "customer";
    }

    if (
      lower.includes("earn") ||
      lower.includes("zone") ||
      lower.includes("position") ||
      lower.includes("rush")
    ) {
      return "zone";
    }

    return "delivery";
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

      if (scenario === "customer") {
        data = await bikerUnresponsiveCustomer(finalQuery, {});
      } else if (scenario === "zone") {
        data = await bikerEarningsZone(finalQuery, {});
      } else {
        data = await bikerSmartDelivery(finalQuery, {});
      }

      const finalText =
        data?.response ||
        data?.answer ||
        JSON.stringify(data, null, 2) ||
        "No response received from backend.";

      setResponse(finalText);
      setParsedResponse(parseAIResponse(finalText));
    } catch (error: any) {
      console.error("Biker API error:", error);
      const errorText =
        error?.response?.data?.detail ||
        "Something went wrong while contacting Delivery AI.";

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
        <span className="text-gray-400 text-sm">Biker Delivery Copilot</span>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* HERO */}
        <div className="mb-10">
          <div className="text-green-400 text-sm font-semibold tracking-widest uppercase mb-3">
            Persona: Biker
          </div>
          <h1 className="text-4xl md:text-5xl font-black leading-tight mb-4">
            Deliver Faster.<br />
            <span className="text-green-400">Earn Smarter.</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl">
            Use AI to optimize delivery routes, identify better earning zones,
            handle operational issues, and make smarter delivery decisions using
            contextual Uber Eats-style intelligence.
          </p>
        </div>

        {/* TOP INSIGHT CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
            <div className="text-sm text-gray-400 mb-2">Best Delivery Zone</div>
            <div className="text-3xl font-black text-green-400 mb-2">
              Madhapur
            </div>
            <p className="text-sm text-gray-400">
              Highest projected short-distance order density right now.
            </p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
            <div className="text-sm text-gray-400 mb-2">Rush Window</div>
            <div className="text-3xl font-black text-green-400 mb-2">
              1–2:30 PM
            </div>
            <p className="text-sm text-gray-400">
              Strong office lunch demand expected in active restaurant corridors.
            </p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
            <div className="text-sm text-gray-400 mb-2">Weather Risk</div>
            <div className="text-3xl font-black text-green-400 mb-2">Low</div>
            <p className="text-sm text-gray-400">
              Conditions are currently favorable for smoother delivery execution.
            </p>
          </div>
        </div>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT */}
          <div className="lg:col-span-2 space-y-8">
            {/* ASK BOX */}
            <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold">Ask Delivery AI</h2>
                  <p className="text-gray-400 text-sm mt-1">
                    Ask about routes, delivery zones, customer issues or order efficiency.
                  </p>
                </div>
                <div className="text-4xl">🚴</div>
              </div>

              <textarea
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Example: Which delivery zone is best for lunch rush right now?"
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
                  {loading ? "Thinking..." : "Ask Delivery AI →"}
                </button>
              </div>
            </div>

            {/* AI RESPONSE */}
            <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6 min-h-[340px]">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold">AI Delivery Guidance</h2>
                  <p className="text-gray-400 text-sm mt-1">
                    Grounded recommendation using delivery route and zone context.
                  </p>
                </div>
                <span className="text-green-400 text-sm font-semibold">
                  Delivery Intelligence
                </span>
              </div>

              {!response && !loading && (
                <div className="text-gray-500 border border-dashed border-gray-700 rounded-2xl p-8 h-[240px] flex items-center justify-center text-center">
                  Ask a biker-related question to get route, delivery or ops guidance.
                </div>
              )}

              {loading && (
                <div className="h-[240px] flex flex-col items-center justify-center text-center">
                  <div className="w-12 h-12 border-4 border-green-400 border-t-transparent rounded-full animate-spin mb-4" />
                  <p className="text-gray-400">
                    Delivery AI is analyzing routes, demand density and weather impact...
                  </p>
                </div>
              )}

              {response && !loading && parsedResponse && (
                <AIResponseCard {...parsedResponse} />
              )}
            </div>
          </div>

          {/* RIGHT */}
          <div className="space-y-6">
            {/* SUPPORTING SIGNALS */}
            <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6">
              <h3 className="text-xl font-bold mb-4">Supporting Signals</h3>
              <div className="space-y-4">
                <div className="bg-black border border-gray-800 rounded-2xl p-4">
                  <div className="text-sm font-semibold text-green-400 mb-1">
                    📦 Delivery Density
                  </div>
                  <p className="text-sm text-gray-400">
                    Order concentration is strongest near restaurant and cloud kitchen clusters.
                  </p>
                </div>

                <div className="bg-black border border-gray-800 rounded-2xl p-4">
                  <div className="text-sm font-semibold text-green-400 mb-1">
                    🗺 Route Efficiency
                  </div>
                  <p className="text-sm text-gray-400">
                    Recommended routes prioritize lower congestion and faster turnaround.
                  </p>
                </div>

                <div className="bg-black border border-gray-800 rounded-2xl p-4">
                  <div className="text-sm font-semibold text-green-400 mb-1">
                    🌧 Weather Effect
                  </div>
                  <p className="text-sm text-gray-400">
                    Rain can reduce biker activity and increase delivery time pressure.
                  </p>
                </div>
              </div>
            </div>

            {/* BIKER USE CASES */}
            <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6">
              <h3 className="text-xl font-bold mb-4">What Delivery AI Can Help With</h3>
              <div className="space-y-3">
                {[
                  "📍 Best zone for orders",
                  "🗺 Faster delivery route",
                  "📦 Customer not responding",
                  "💰 Better earning positioning",
                  "🌧 Weather-aware delivery planning",
                  "⏱ Delivery efficiency optimization",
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
                Delivery Smart Tip
              </div>
              <h3 className="text-xl font-bold mb-2">
                Short loops often beat long runs
              </h3>
              <p className="text-sm text-gray-200 leading-7">
                During high-density order windows, shorter delivery loops can improve
                completion count and boost overall per-hour earnings more than long
                single-distance trips.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}