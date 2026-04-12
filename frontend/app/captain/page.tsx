"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  captainDestinationMode,
  captainSmartRoute,
  captainIncentiveOptimization,
} from "@/lib/api";
import AIResponseCard from "@/components/AIResponseCard";
import { parseAIResponse } from "@/lib/parseResponse";

export default function CaptainPage() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState("");
  const [parsedResponse, setParsedResponse] = useState<any>(null);

  const quickPrompts = [
    "Where should I position myself for highest demand now?",
    "Best route to avoid traffic and get more trips?",
    "How can I maximize earnings in next 2 hours?",
    "Should I enable destination mode now?",
    "Where is demand highest right now?",
  ];

  const detectScenario = (text: string) => {
    const lower = text.toLowerCase();

    if (
      lower.includes("destination") ||
      lower.includes("heading home") ||
      lower.includes("home route")
    ) {
      return "destination";
    }

    if (
      lower.includes("earn") ||
      lower.includes("incentive") ||
      lower.includes("maximize") ||
      lower.includes("more money")
    ) {
      return "incentive";
    }

    return "route";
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

      if (scenario === "destination") {
        data = await captainDestinationMode(finalQuery, {});
      } else if (scenario === "incentive") {
        data = await captainIncentiveOptimization(finalQuery, {});
      } else {
        data = await captainSmartRoute(finalQuery, {});
      }

      const finalText =
        data?.response ||
        data?.answer ||
        JSON.stringify(data, null, 2) ||
        "No response received from backend.";

      setResponse(finalText);
      setParsedResponse(parseAIResponse(finalText));
    } catch (error: any) {
      console.error("Captain API error:", error);
      const errorText =
        error?.response?.data?.detail ||
        "Something went wrong while contacting Captain AI.";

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
        <span className="text-gray-400 text-sm">Captain Intelligence Console</span>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* HERO */}
        <div className="mb-10">
          <div className="text-green-400 text-sm font-semibold tracking-widest uppercase mb-3">
            Persona: Captain
          </div>
          <h1 className="text-4xl md:text-5xl font-black leading-tight mb-4">
            Drive Smarter.<br />
            <span className="text-green-400">Earn Better.</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl">
            Use AI to position yourself for demand spikes, maximize earnings,
            optimize routes, and make smarter on-road decisions with contextual
            retrieval from Uber mobility data.
          </p>
        </div>

        {/* SHOWSTOPPER ALERT */}
        <div className="mb-10 bg-gradient-to-r from-green-900 to-green-800 border border-green-500 rounded-3xl p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="text-4xl">⚡</div>
            <div>
              <div className="text-green-300 text-xs font-bold uppercase tracking-widest mb-2">
                Predictive Demand Positioning
              </div>
              <h2 className="text-2xl font-bold mb-2">
                Demand spike likely near Hitech City in 20 mins
              </h2>
              <p className="text-gray-200 text-sm leading-7 max-w-2xl">
                Based on office closing patterns, weather conditions, and lower
                nearby captain supply, this zone is likely to generate higher
                ride requests shortly.
              </p>
            </div>
          </div>
          <button
            onClick={() =>
              handleAsk("Where should I position myself for highest demand now?")
            }
            className="bg-black hover:bg-gray-900 border border-green-400 text-green-400 font-bold px-5 py-3 rounded-xl transition"
          >
            Ask AI →
          </button>
        </div>

        {/* TOP INSIGHT CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
            <div className="text-sm text-gray-400 mb-2">Best Earning Zone</div>
            <div className="text-3xl font-black text-green-400 mb-2">
              Hitech City
            </div>
            <p className="text-sm text-gray-400">
              Highest projected ride demand based on current mobility signals.
            </p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
            <div className="text-sm text-gray-400 mb-2">Estimated Surge Window</div>
            <div className="text-3xl font-black text-green-400 mb-2">
              20–30 min
            </div>
            <p className="text-sm text-gray-400">
              Demand likely to rise as office exit and traffic intensity increase.
            </p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
            <div className="text-sm text-gray-400 mb-2">Supply Pressure</div>
            <div className="text-3xl font-black text-green-400 mb-2">Low</div>
            <p className="text-sm text-gray-400">
              Fewer nearby captains available, increasing match probability.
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
                  <h2 className="text-2xl font-bold">Ask Captain AI</h2>
                  <p className="text-gray-400 text-sm mt-1">
                    Ask about demand, positioning, destination mode, routes or earnings.
                  </p>
                </div>
                <div className="text-4xl">🚗</div>
              </div>

              <textarea
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Example: Where should I go right now for better ride demand?"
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
                  {loading ? "Thinking..." : "Ask Captain AI →"}
                </button>
              </div>
            </div>

            {/* AI RESPONSE */}
            <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6 min-h-[340px]">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold">AI Captain Strategy</h2>
                  <p className="text-gray-400 text-sm mt-1">
                    Grounded operational recommendation using retrieved Uber context.
                  </p>
                </div>
                <span className="text-green-400 text-sm font-semibold">
                  Demand Intelligence
                </span>
              </div>

              {!response && !loading && (
                <div className="text-gray-500 border border-dashed border-gray-700 rounded-2xl p-8 h-[240px] flex items-center justify-center text-center">
                  Ask a captain-related question to get route, demand or earnings intelligence.
                </div>
              )}

              {loading && (
                <div className="h-[240px] flex flex-col items-center justify-center text-center">
                  <div className="w-12 h-12 border-4 border-green-400 border-t-transparent rounded-full animate-spin mb-4" />
                  <p className="text-gray-400">
                    Captain AI is analyzing traffic, events, driver supply and demand...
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
                    🏢 Office Dispersal
                  </div>
                  <p className="text-sm text-gray-400">
                    Nearby office closing patterns indicate rising ride request probability.
                  </p>
                </div>

                <div className="bg-black border border-gray-800 rounded-2xl p-4">
                  <div className="text-sm font-semibold text-green-400 mb-1">
                    🚦 Traffic Signal
                  </div>
                  <p className="text-sm text-gray-400">
                    Avoid high-friction junctions to maximize trip turnaround speed.
                  </p>
                </div>

                <div className="bg-black border border-gray-800 rounded-2xl p-4">
                  <div className="text-sm font-semibold text-green-400 mb-1">
                    🌧 Weather Impact
                  </div>
                  <p className="text-sm text-gray-400">
                    Light rain often reduces driver supply and increases rider urgency.
                  </p>
                </div>
              </div>
            </div>

            {/* CAPTAIN USE CASES */}
            <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6">
              <h3 className="text-xl font-bold mb-4">What Captain AI Can Help With</h3>
              <div className="space-y-3">
                {[
                  "📍 Best zone for demand",
                  "🎯 Destination mode guidance",
                  "🗺 Smarter route suggestions",
                  "💰 Earnings optimization",
                  "⚡ Demand spike prediction",
                  "🚘 Better trip positioning strategy",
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
                Captain Smart Tip
              </div>
              <h3 className="text-xl font-bold mb-2">
                Position for exits, not just hotspots
              </h3>
              <p className="text-sm text-gray-200 leading-7">
                Being near likely demand-generation points like office exits or
                event dispersal areas can outperform simply waiting in crowded
                hotspots with many other captains.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}