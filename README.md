# 🚗 Uber LLM Prototype — AI Mobility Intelligence System

A full-stack **AI-powered Uber-like application** that demonstrates how Large Language Models (LLMs) can be integrated into a mobility platform to provide **context-aware, decision intelligence** for multiple user personas.

Built using a **Retrieval-Augmented Generation (RAG)** pipeline, ensuring all responses are grounded in real Uber domain data — eliminating hallucinations.

---

## 🔥 Project Overview

This project simulates how Uber can leverage AI to assist:

* 👤 Riders (fare clarity, trip planning)
* 🚗 Captains (earnings, routing, positioning)
* 🚴 Bikers (delivery optimization, zone intelligence)

Instead of building many shallow features, the system focuses on:

> **Depth over breadth — 9 deeply engineered scenarios + 1 showstopper feature**

---

## 🎯 Core Objectives

* Build a full-stack Uber-like system with LLM integration
* Implement persona-based AI assistants
* Use **ChromaDB + RAG** for grounded responses
* Design real-world prompt engineering workflows
* Create a **predictive demand system (showstopper feature)**
* Run everything locally using free, open-source tools

---

## 🧠 System Architecture

### 🔁 High-Level Flow

```
User (Rider / Captain / Biker)
        ↓
Next.js Frontend (localhost:3000)
        ↓
FastAPI Backend (localhost:8000)
        ↓
RAG Pipeline (retrieve + generate)
        ↓
ChromaDB (8 Collections - Vector DB)
        ↓
Phi3 Mini (via Ollama)
        ↓
Structured AI Response → UI
```

---

## 📊 Architecture Diagram

```
             ┌──────────────────────────┐
             │        USER QUERY        │
             │  (Rider / Captain etc)  │
             └────────────┬─────────────┘
                          ↓
             ┌──────────────────────────┐
             │     Next.js Frontend     │
             │  (UI + Scenario Detect)  │
             └────────────┬─────────────┘
                          ↓
             ┌──────────────────────────┐
             │     FastAPI Backend      │
             │   (Routing + Endpoints)  │
             └────────────┬─────────────┘
                          ↓
             ┌──────────────────────────┐
             │       RAG Pipeline       │
             │ retrieve + call_llm()    │
             └────────────┬─────────────┘
                          ↓
        ┌────────────────────────────────────┐
        │           ChromaDB (Vector DB)     │
        │  surge | weather | trips | events  │
        └────────────────────────────────────┘
                          ↓
             ┌──────────────────────────┐
             │   Phi3 Mini (Ollama)     │
             │  Context-aware reasoning │
             └────────────┬─────────────┘
                          ↓
             ┌──────────────────────────┐
             │  Structured AI Response  │
             │ + Source Attribution     │
             └──────────────────────────┘
```

---

## ⚙️ RAG Pipeline

```
User Query
↓
Scenario Detection
↓
Embedding (SentenceTransformers)
↓
ChromaDB Retrieval (Top Documents)
↓
Context Injection
↓
LLM (Phi3 Mini)
↓
Grounded Response
```

### Why RAG?

| Without RAG    | With RAG                |
| -------------- | ----------------------- |
| LLM guesses    | Uses real data          |
| Hallucinations | Grounded answers        |
| Generic output | Context-aware reasoning |

---

## 👥 Personas & Scenarios

### 👤 Rider

* Surge Pricing Explanation
* Cancellation Advice
* Multi-stop Trip Planning

### 🚗 Captain

* Destination Mode Matching *(real-world inspired)*
* Smart Route Suggestion
* Incentive Optimization

### 🚴 Biker

* Smart Delivery Routing
* Unresponsive Customer Protocol *(real-world inspired)*
* Earnings per Zone

---

## 🧠 ChromaDB Collections

* surge_rules
* weather_data
* driver_stats
* rider_policies
* biker_routes
* trip_logs
* traffic_data
* event_data

These simulate **real Uber operational intelligence**.

---

## ⚡ Showstopper Feature — Predictive Demand Positioning

### 🚀 What it does

Predicts demand spikes **15–20 minutes before they happen** and suggests positioning.

### Example

```
Head to Hitech City NOW — 14 ride requests expected
```

### Logic

* Event timing
* Driver availability
* Historical demand
* Traffic + weather

### Impact

| Stakeholder | Benefit         |
| ----------- | --------------- |
| Rider       | Faster pickup   |
| Captain     | Higher earnings |
| Platform    | Better matching |

---

## 🏗️ Tech Stack

### Frontend

* Next.js (App Router)
* TypeScript
* Tailwind CSS
* Axios

### Backend

* FastAPI
* Python

### AI Stack

* Phi3 Mini (Ollama)
* SentenceTransformers
* ChromaDB

### Environment

* 100% Local
* 100% Free
* No cloud dependency

---

## 📂 Project Structure

```
uber_llm_prototype/

├── backend/
│   ├── chromadb_setup.py
│   ├── rag_pipeline.py
│   ├── main.py
│   ├── prompts/
│   └── chroma_store/

├── frontend/
│   ├── app/
│   ├── components/
│   ├── lib/
│   └── package.json

├── .gitignore
├── requirements.txt
└── README.md
```

---

## 🔌 API Endpoints

| Persona | Endpoint                        |
| ------- | ------------------------------- |
| Rider   | /rider/surge-pricing            |
| Rider   | /rider/cancellation-advice      |
| Rider   | /rider/multi-stop-trip          |
| Captain | /captain/destination-mode       |
| Captain | /captain/smart-route            |
| Captain | /captain/incentive-optimization |
| Biker   | /biker/smart-delivery           |
| Biker   | /biker/unresponsive-customer    |
| Biker   | /biker/earnings-zone            |
| All     | /showstopper/predictive-demand  |

---

## ⚙️ Setup Instructions

### 🔹 Prerequisites

* Python 3.11+
* Node.js 18+
* Ollama
* Git

---

### 🔹 Backend Setup

```bash
cd backend

python -m venv .venv
.venv\Scripts\activate

pip install -r requirements.txt

ollama pull phi3:mini

python chromadb_setup.py

uvicorn main:app --reload
```

---

### 🔹 Frontend Setup

```bash
cd frontend

npm install
npm run dev
```

---

### 🔹 Access

* Frontend → http://localhost:3000
* Backend → http://127.0.0.1:8000
* API Docs → http://127.0.0.1:8000/docs

---

## 🧠 Key Highlights

* Multi-persona AI system
* RAG-based architecture
* Zero hallucination design
* Explainable AI (source chips)
* Real-world scenario design
* Modular & scalable system

---

## 🚀 Future Improvements

* Structured JSON responses from backend
* Streaming LLM responses
* Real-time data integration
* Cloud deployment (optional)

---

## 👨‍💻 Author

**Varun Sai Katukuri**

---

## ⭐ Support

If you like this project, give it a ⭐ on GitHub!
