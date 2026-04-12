import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000";

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// ─────────────────────────────────────────
// RIDER API CALLS
// ─────────────────────────────────────────
export const riderSurgePricing = async (
  query: string,
  context: object
) => {
  const res = await api.post("/rider/surge-pricing", {
    scenario: "surge_pricing",
    query,
    context,
  });
  return res.data;
};

export const riderCancellationAdvice = async (
  query: string,
  context: object
) => {
  const res = await api.post("/rider/cancellation-advice", {
    scenario: "cancellation_advice",
    query,
    context,
  });
  return res.data;
};

export const riderMultiStopTrip = async (
  query: string,
  context: object
) => {
  const res = await api.post("/rider/multi-stop-trip", {
    scenario: "multi_stop_trip",
    query,
    context,
  });
  return res.data;
};

// ─────────────────────────────────────────
// CAPTAIN API CALLS
// ─────────────────────────────────────────
export const captainDestinationMode = async (
  query: string,
  context: object
) => {
  const res = await api.post("/captain/destination-mode", {
    scenario: "destination_mode",
    query,
    context,
  });
  return res.data;
};

export const captainSmartRoute = async (
  query: string,
  context: object
) => {
  const res = await api.post("/captain/smart-route", {
    scenario: "smart_route",
    query,
    context,
  });
  return res.data;
};

export const captainIncentiveOptimization = async (
  query: string,
  context: object
) => {
  const res = await api.post("/captain/incentive-optimization", {
    scenario: "incentive_optimization",
    query,
    context,
  });
  return res.data;
};

// ─────────────────────────────────────────
// BIKER API CALLS
// ─────────────────────────────────────────
export const bikerSmartDelivery = async (
  query: string,
  context: object
) => {
  const res = await api.post("/biker/smart-delivery", {
    scenario: "smart_delivery",
    query,
    context,
  });
  return res.data;
};

export const bikerUnresponsiveCustomer = async (
  query: string,
  context: object
) => {
  const res = await api.post("/biker/unresponsive-customer", {
    scenario: "unresponsive_customer",
    query,
    context,
  });
  return res.data;
};

export const bikerEarningsZone = async (
  query: string,
  context: object
) => {
  const res = await api.post("/biker/earnings-zone", {
    scenario: "earnings_zone",
    query,
    context,
  });
  return res.data;
};

// ─────────────────────────────────────────
// SHOWSTOPPER API CALL
// ─────────────────────────────────────────
export const showstopperPredictiveDemand = async (
  query: string,
  context: object
) => {
  const res = await api.post("/showstopper/predictive-demand", {
    query,
    context,
  });
  return res.data;
};