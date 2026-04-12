import os
import ollama
import chromadb
from chromadb.utils.embedding_functions import (
    SentenceTransformerEmbeddingFunction
)
from dotenv import load_dotenv

load_dotenv()

# ─────────────────────────────────────────
# INITIALIZE CLIENTS
# ─────────────────────────────────────────
embedding_function = SentenceTransformerEmbeddingFunction(
    model_name="all-MiniLM-L6-v2"
)

chroma_client = chromadb.PersistentClient(
    path=os.getenv("CHROMA_PERSIST_DIR", "./chroma_store")
)


# ─────────────────────────────────────────
# COLLECTION MAPPING
# ─────────────────────────────────────────
SCENARIO_COLLECTIONS = {
    # RIDER
    "surge_pricing": [
        "surge_rules",
        "weather_data",
        "driver_stats"
    ],
    "cancellation_advice": [
        "rider_policies",
        "trip_logs"
    ],
    "multi_stop_trip": [
        "biker_routes",
        "rider_policies",
        "traffic_data",
        "surge_rules"
    ],

    # CAPTAIN
    "destination_mode": [
        "driver_stats",
        "trip_logs",
        "biker_routes",
        "traffic_data"
    ],
    "smart_route": [
        "biker_routes",
        "traffic_data",
        "weather_data",
        "trip_logs"
    ],
    "incentive_optimization": [
        "driver_stats",
        "surge_rules",
        "trip_logs",
        "event_data"
    ],

    # BIKER
    "smart_delivery": [
        "biker_routes",
        "traffic_data",
        "trip_logs",
        "weather_data"
    ],
    "unresponsive_customer": [
        "rider_policies",
        "trip_logs",
        "driver_stats"
    ],
    "earnings_zone": [
        "surge_rules",
        "driver_stats",
        "trip_logs",
        "event_data"
    ],

    # SHOWSTOPPER
    "predictive_demand": [
        "event_data",
        "driver_stats",
        "trip_logs",
        "traffic_data",
        "surge_rules"
    ],
}


# ─────────────────────────────────────────
# STEP 1 — RETRIEVE CONTEXT FROM CHROMADB
# ─────────────────────────────────────────
def retrieve_context(scenario: str, query: str) -> str:
    collections = SCENARIO_COLLECTIONS.get(scenario, [])

    if not collections:
        return "No relevant context found."

    all_results = []

    for collection_name in collections:
        try:
            collection = chroma_client.get_collection(
                name=collection_name,
                embedding_function=embedding_function
            )
            results = collection.query(
                query_texts=[query],
                n_results=2
            )
            docs = results["documents"][0]
            for doc in docs:
                all_results.append(
                    f"[{collection_name}]: {doc}"
                )
        except Exception as e:
            print(f"⚠️ Could not query {collection_name}: {e}")
            continue

    if not all_results:
        return "No relevant context found."

    return "\n\n".join(all_results)


# ─────────────────────────────────────────
# STEP 2 — CALL PHI VIA OLLAMA
# ─────────────────────────────────────────
def call_claude(
    system_prompt: str,
    user_message: str,
    context: str
) -> str:
    full_system_prompt = f"""
{system_prompt}

─────────────────────────────
RETRIEVED CONTEXT FROM DATABASE:
{context}
─────────────────────────────

IMPORTANT RULES:
- Answer ONLY based on the context provided
- Never guess or make up data
- Be friendly, clear and concise
- Always give actionable advice
"""
    response = ollama.chat(
        model="phi3:mini",
        messages=[
            {
                "role": "system",
                "content": full_system_prompt
            },
            {
                "role": "user",
                "content": user_message
            }
        ]
    )
    return response["message"]["content"]


# ─────────────────────────────────────────
# STEP 3 — MAIN RAG PIPELINE FUNCTION
# ─────────────────────────────────────────
def run_rag_pipeline(
    scenario: str,
    user_message: str,
    system_prompt: str,
    context_override: dict = None
) -> dict:
    query = user_message

    extra_context = ""
    if context_override:
        extra_context = "\n\nLIVE CONTEXT:\n"
        for key, value in context_override.items():
            extra_context += f"- {key}: {value}\n"

    # Step 1 — Retrieve from ChromaDB
    print(f"\n🔍 Retrieving context for: {scenario}")
    retrieved = retrieve_context(scenario, query)
    print(f"✅ Retrieved {len(retrieved)} chars from ChromaDB")

    # Combine retrieved + live context
    full_context = retrieved + extra_context

    # Step 2 — Call Phi via Ollama
    print(f"🧠 Calling Phi for scenario: {scenario}")
    response = call_claude(
        system_prompt=system_prompt,
        user_message=user_message,
        context=full_context
    )
    print(f"✅ Phi responded  successfully")

    return {
        "scenario": scenario,
        "query": user_message,
        "retrieved_context": retrieved,
        "response": response
    }


# ─────────────────────────────────────────
# QUICK TEST
# ─────────────────────────────────────────
if __name__ == "__main__":
    print("🧪 Testing RAG Pipeline...\n")

    test_system_prompt = """
You are Uber's intelligent ride assistant.
Help riders understand pricing and
trip related queries clearly and friendly.
"""

    result = run_rag_pipeline(
        scenario="surge_pricing",
        user_message="Why is my fare higher than usual today?",
        system_prompt=test_system_prompt,
        context_override={
            "city": "Hyderabad",
            "current_time": "8:30 AM Monday",
            "location": "Madhapur",
            "surge_multiplier": "1.6x"
        }
    )

    print("\n─────────────────────────────")
    print("📱 Phi's Response:")
    print("─────────────────────────────")
    print(result["response"])
    print("─────────────────────────────")
    print("\n✅ RAG Pipeline test complete!")