import os
import chromadb
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv

from rag_pipeline import run_rag_pipeline
from prompts import (
    surge_pricing_prompt,
    cancellation_advice_prompt,
    multi_stop_trip_prompt,
    destination_mode_prompt,
    smart_route_prompt,
    incentive_optimization_prompt,
    smart_delivery_prompt,
    unresponsive_customer_prompt,
    earnings_zone_prompt,
    predictive_demand_prompt
)

load_dotenv()

# ─────────────────────────────────────────
# INITIALIZE FASTAPI
# ─────────────────────────────────────────
app = FastAPI(
    title="Uber LLM Prototype API",
    description="RAG powered Uber assistant for Rider, Captain and Biker",
    version="1.0.0"
)

# Allow React frontend to call this API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ─────────────────────────────────────────
# REQUEST MODELS
# ─────────────────────────────────────────
class RiderRequest(BaseModel):
    scenario: str
    query: str
    context: dict = {}

class CaptainRequest(BaseModel):
    scenario: str
    query: str
    context: dict = {}

class BikerRequest(BaseModel):
    scenario: str
    query: str
    context: dict = {}

class ShowstopperRequest(BaseModel):
    query: str
    context: dict = {}


# ─────────────────────────────────────────
# HEALTH CHECK
# ─────────────────────────────────────────
@app.get("/")
def health_check():
    return {
        "status": "✅ Uber LLM Prototype API is running!",
        "version": "1.0.0",
        "personas": ["rider", "captain", "biker"],
        "scenarios": 9,
        "showstopper": "predictive_demand"
    }


# ─────────────────────────────────────────
# RIDER ENDPOINTS
# ─────────────────────────────────────────
@app.post("/rider/surge-pricing")
def rider_surge_pricing(request: RiderRequest):
    try:
        system_prompt = surge_pricing_prompt(
            request.context
        )
        result = run_rag_pipeline(
            scenario="surge_pricing",
            user_message=request.query,
            system_prompt=system_prompt,
            context_override=request.context
        )
        return {
            "persona": "rider",
            "scenario": "surge_pricing",
            "query": request.query,
            "response": result["response"],
            "context_used": result["retrieved_context"]
        }
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )


@app.post("/rider/cancellation-advice")
def rider_cancellation_advice(request: RiderRequest):
    try:
        system_prompt = cancellation_advice_prompt(
            request.context
        )
        result = run_rag_pipeline(
            scenario="cancellation_advice",
            user_message=request.query,
            system_prompt=system_prompt,
            context_override=request.context
        )
        return {
            "persona": "rider",
            "scenario": "cancellation_advice",
            "query": request.query,
            "response": result["response"],
            "context_used": result["retrieved_context"]
        }
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )


@app.post("/rider/multi-stop-trip")
def rider_multi_stop_trip(request: RiderRequest):
    try:
        system_prompt = multi_stop_trip_prompt(
            request.context
        )
        result = run_rag_pipeline(
            scenario="multi_stop_trip",
            user_message=request.query,
            system_prompt=system_prompt,
            context_override=request.context
        )
        return {
            "persona": "rider",
            "scenario": "multi_stop_trip",
            "query": request.query,
            "response": result["response"],
            "context_used": result["retrieved_context"]
        }
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )


# ─────────────────────────────────────────
# CAPTAIN ENDPOINTS
# ─────────────────────────────────────────
@app.post("/captain/destination-mode")
def captain_destination_mode(request: CaptainRequest):
    try:
        system_prompt = destination_mode_prompt(
            request.context
        )
        result = run_rag_pipeline(
            scenario="destination_mode",
            user_message=request.query,
            system_prompt=system_prompt,
            context_override=request.context
        )
        return {
            "persona": "captain",
            "scenario": "destination_mode",
            "query": request.query,
            "response": result["response"],
            "context_used": result["retrieved_context"]
        }
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )


@app.post("/captain/smart-route")
def captain_smart_route(request: CaptainRequest):
    try:
        system_prompt = smart_route_prompt(
            request.context
        )
        result = run_rag_pipeline(
            scenario="smart_route",
            user_message=request.query,
            system_prompt=system_prompt,
            context_override=request.context
        )
        return {
            "persona": "captain",
            "scenario": "smart_route",
            "query": request.query,
            "response": result["response"],
            "context_used": result["retrieved_context"]
        }
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )


@app.post("/captain/incentive-optimization")
def captain_incentive_optimization(
    request: CaptainRequest
):
    try:
        system_prompt = incentive_optimization_prompt(
            request.context
        )
        result = run_rag_pipeline(
            scenario="incentive_optimization",
            user_message=request.query,
            system_prompt=system_prompt,
            context_override=request.context
        )
        return {
            "persona": "captain",
            "scenario": "incentive_optimization",
            "query": request.query,
            "response": result["response"],
            "context_used": result["retrieved_context"]
        }
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )


# ─────────────────────────────────────────
# BIKER ENDPOINTS
# ─────────────────────────────────────────
@app.post("/biker/smart-delivery")
def biker_smart_delivery(request: BikerRequest):
    try:
        system_prompt = smart_delivery_prompt(
            request.context
        )
        result = run_rag_pipeline(
            scenario="smart_delivery",
            user_message=request.query,
            system_prompt=system_prompt,
            context_override=request.context
        )
        return {
            "persona": "biker",
            "scenario": "smart_delivery",
            "query": request.query,
            "response": result["response"],
            "context_used": result["retrieved_context"]
        }
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )


@app.post("/biker/unresponsive-customer")
def biker_unresponsive_customer(
    request: BikerRequest
):
    try:
        system_prompt = unresponsive_customer_prompt(
            request.context
        )
        result = run_rag_pipeline(
            scenario="unresponsive_customer",
            user_message=request.query,
            system_prompt=system_prompt,
            context_override=request.context
        )
        return {
            "persona": "biker",
            "scenario": "unresponsive_customer",
            "query": request.query,
            "response": result["response"],
            "context_used": result["retrieved_context"]
        }
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )


@app.post("/biker/earnings-zone")
def biker_earnings_zone(request: BikerRequest):
    try:
        system_prompt = earnings_zone_prompt(
            request.context
        )
        result = run_rag_pipeline(
            scenario="earnings_zone",
            user_message=request.query,
            system_prompt=system_prompt,
            context_override=request.context
        )
        return {
            "persona": "biker",
            "scenario": "earnings_zone",
            "query": request.query,
            "response": result["response"],
            "context_used": result["retrieved_context"]
        }
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )


# ─────────────────────────────────────────
# SHOWSTOPPER ENDPOINT
# ─────────────────────────────────────────
@app.post("/showstopper/predictive-demand")
def showstopper_predictive_demand(
    request: ShowstopperRequest
):
    try:
        system_prompt = predictive_demand_prompt(
            request.context
        )
        result = run_rag_pipeline(
            scenario="predictive_demand",
            user_message=request.query,
            system_prompt=system_prompt,
            context_override=request.context
        )
        return {
            "persona": "all",
            "scenario": "predictive_demand",
            "query": request.query,
            "response": result["response"],
            "context_used": result["retrieved_context"]
        }
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )