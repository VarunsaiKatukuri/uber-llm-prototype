export function parseAIResponse(raw: string) {
  const lines = raw
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  let title = "AI Recommendation";
  let summary = "";
  let reasons: string[] = [];
  let actions: string[] = [];
  let outcome = "";

  let section: "summary" | "reasons" | "actions" | "outcome" = "summary";

  for (const line of lines) {
    const lower = line.toLowerCase();

    // 🔹 Detect section switches
    if (
      lower.includes("why this recommendation") ||
      lower.includes("why this matters") ||
      lower.includes("why this suggestion")
    ) {
      section = "reasons";
      continue;
    }

    if (
      lower.includes("action plan") ||
      lower.includes("recommended action") ||
      lower.includes("what you should do") ||
      lower.includes("next steps")
    ) {
      section = "actions";
      continue;
    }

    if (
      lower.includes("expected outcome") ||
      lower.includes("estimated impact") ||
      lower.includes("likely outcome") ||
      lower.includes("expected result")
    ) {
      section = "outcome";
      continue;
    }

    // 🔹 Detect recommendation title
    if (
      lower.includes("best recommendation") ||
      lower.includes("recommendation for you") ||
      lower.startsWith("recommendation:")
    ) {
      title = line
        .replace("Best recommendation for you right now:", "")
        .replace("Recommendation:", "")
        .trim() || title;
      continue;
    }

    // 🔹 Bullet point parsing
    if (line.startsWith("•") || line.startsWith("-")) {
      const clean = line.replace(/^[•-]\s*/, "").trim();

      if (section === "reasons") {
        reasons.push(clean);
      } else if (section === "actions") {
        actions.push(clean);
      } else if (section === "summary") {
        if (!summary) summary = clean;
        else summary += " " + clean;
      }
      continue;
    }

    // 🔹 Normal line parsing
    if (section === "summary") {
      summary += (summary ? " " : "") + line;
    } else if (section === "reasons") {
      reasons.push(line);
    } else if (section === "actions") {
      actions.push(line);
    } else if (section === "outcome") {
      outcome += (outcome ? " " : "") + line;
    }
  }

  return {
    title,
    summary: summary || "No summary available.",
    reasons,
    actions,
    outcome,
    sources: detectSources(raw),
  };
}

// 🔥 Simple source inference based on keywords
function detectSources(text: string): string[] {
  const lower = text.toLowerCase();
  const sources = new Set<string>();

  if (lower.includes("rain") || lower.includes("weather")) {
    sources.add("weather_data");
  }

  if (
    lower.includes("surge") ||
    lower.includes("pricing") ||
    lower.includes("fare")
  ) {
    sources.add("surge_rules");
  }

  if (
    lower.includes("traffic") ||
    lower.includes("route") ||
    lower.includes("congestion")
  ) {
    sources.add("traffic_data");
  }

  if (
    lower.includes("event") ||
    lower.includes("office") ||
    lower.includes("campus") ||
    lower.includes("closing time")
  ) {
    sources.add("event_data");
  }

  if (
    lower.includes("trip") ||
    lower.includes("demand") ||
    lower.includes("ride requests") ||
    lower.includes("driver supply")
  ) {
    sources.add("trip_logs");
  }

  if (
    lower.includes("cancel") ||
    lower.includes("policy") ||
    lower.includes("free cancellation")
  ) {
    sources.add("rider_policies");
  }

  if (
    lower.includes("delivery") ||
    lower.includes("biker") ||
    lower.includes("restaurant") ||
    lower.includes("order")
  ) {
    sources.add("biker_routes");
  }

  if (sources.size === 0) {
    sources.add("general_context");
  }

  return Array.from(sources);
}