"use client";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-black text-white">
      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-8 py-4 border-b border-gray-800">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-black text-green-400">
            UBER
          </span>
          <span className="text-xs bg-green-400 text-black font-bold px-2 py-1 rounded-full">
            LLM
          </span>
        </div>
        <span className="text-gray-400 text-sm">
          Powered by RAG + ChromaDB
        </span>
      </nav>

      {/* HERO */}
      <div className="flex flex-col items-center justify-center text-center px-6 py-20">
        <div className="mb-4 text-green-400 text-sm font-semibold tracking-widest uppercase">
          AI Powered Mobility Assistant
        </div>
        <h1 className="text-5xl font-black mb-4 leading-tight">
          Smart Rides.<br />
          <span className="text-green-400">
            Zero Hallucination.
          </span>
        </h1>
        <p className="text-gray-400 text-lg mb-12 max-w-xl">
          Select your persona to experience
          intelligent LLM assistance powered
          by real Uber data via RAG pipeline.
        </p>

        {/* PERSONA CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">

          {/* RIDER */}
          <div
            onClick={() => router.push("/rider")}
            className="cursor-pointer bg-gray-900 border border-gray-700 hover:border-green-400 rounded-2xl p-8 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-400/20"
          >
            <div className="text-5xl mb-4">🧑</div>
            <h2 className="text-xl font-bold mb-2">
              Rider
            </h2>
            <p className="text-gray-400 text-sm mb-6">
              Book rides, understand surge pricing,
              plan multi-stop trips and get
              cancellation advice.
            </p>
            <div className="flex flex-col gap-2">
              <span className="text-xs bg-gray-800 text-green-400 px-3 py-1 rounded-full">
                💰 Surge Pricing
              </span>
              <span className="text-xs bg-gray-800 text-green-400 px-3 py-1 rounded-full">
                ❌ Cancellation Advice
              </span>
              <span className="text-xs bg-gray-800 text-green-400 px-3 py-1 rounded-full">
                🗺 Multi-stop Trip
              </span>
            </div>
          </div>

          {/* CAPTAIN */}
          <div
            onClick={() => router.push("/captain")}
            className="cursor-pointer bg-gray-900 border border-gray-700 hover:border-green-400 rounded-2xl p-8 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-400/20"
          >
            <div className="text-5xl mb-4">🚗</div>
            <h2 className="text-xl font-bold mb-2">
              Captain
            </h2>
            <p className="text-gray-400 text-sm mb-6">
              Maximize earnings, find rides along
              your route and get smart navigation
              suggestions.
            </p>
            <div className="flex flex-col gap-2">
              <span className="text-xs bg-gray-800 text-green-400 px-3 py-1 rounded-full">
                🎯 Destination Mode
              </span>
              <span className="text-xs bg-gray-800 text-green-400 px-3 py-1 rounded-full">
                🗺 Smart Route
              </span>
              <span className="text-xs bg-gray-800 text-green-400 px-3 py-1 rounded-full">
                💰 Incentive Optimization
              </span>
            </div>
          </div>

          {/* BIKER */}
          <div
            onClick={() => router.push("/biker")}
            className="cursor-pointer bg-gray-900 border border-gray-700 hover:border-green-400 rounded-2xl p-8 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-400/20"
          >
            <div className="text-5xl mb-4">🚴</div>
            <h2 className="text-xl font-bold mb-2">
              Biker
            </h2>
            <p className="text-gray-400 text-sm mb-6">
              Optimize deliveries, handle
              unresponsive customers and find
              the best earning zones.
            </p>
            <div className="flex flex-col gap-2">
              <span className="text-xs bg-gray-800 text-green-400 px-3 py-1 rounded-full">
                🗺 Smart Delivery
              </span>
              <span className="text-xs bg-gray-800 text-green-400 px-3 py-1 rounded-full">
                📦 Unresponsive Customer
              </span>
              <span className="text-xs bg-gray-800 text-green-400 px-3 py-1 rounded-full">
                📍 Earnings Zone
              </span>
            </div>
          </div>

        </div>

        {/* SHOWSTOPPER BANNER */}
        <div
          onClick={() => router.push("/captain")}
          className="cursor-pointer mt-10 w-full max-w-4xl bg-gradient-to-r from-green-900 to-green-800 border border-green-500 rounded-2xl p-6 flex items-center justify-between hover:scale-105 transition-all duration-300"
        >
          <div className="flex items-center gap-4">
            <span className="text-3xl">🔔</span>
            <div className="text-left">
              <div className="text-green-400 text-xs font-bold uppercase tracking-widest mb-1">
                Showstopper Feature
              </div>
              <div className="text-white font-bold text-lg">
                Predictive Demand Positioning
              </div>
              <div className="text-gray-300 text-sm">
                LLM predicts demand spikes before
                they happen and notifies captains
                to position themselves! ⚡
              </div>
            </div>
          </div>
          <span className="text-green-400 text-2xl">→</span>
        </div>

        {/* STACK BADGES */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {[
            "phi3:mini",
            "ChromaDB",
            "RAG Pipeline",
            "FastAPI",
            "Next.js",
            "LangChain",
          ].map((tech) => (
            <span
              key={tech}
              className="text-xs bg-gray-900 border border-gray-700 text-gray-400 px-4 py-2 rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </main>
  );
}