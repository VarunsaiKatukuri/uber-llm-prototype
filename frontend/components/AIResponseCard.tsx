import SourceChips from "./SourceChips";

type AIResponseCardProps = {
  title?: string;
  summary?: string;
  reasons?: string[];
  actions?: string[];
  outcome?: string;
  sources?: string[];
};

export default function AIResponseCard({
  title = "AI Recommendation",
  summary = "No summary available.",
  reasons = [],
  actions = [],
  outcome = "",
  sources = [],
}: AIResponseCardProps) {
  return (
    <div className="bg-black border border-gray-800 rounded-2xl p-6 space-y-6">
      {/* TITLE + SUMMARY */}
      <div>
        <div className="text-xs text-green-400 font-bold uppercase tracking-widest mb-2">
          AI Recommendation
        </div>
        <h3 className="text-2xl font-bold text-white">{title}</h3>
        <p className="text-gray-300 mt-3 leading-7">{summary}</p>
      </div>

      {/* REASONS */}
      {reasons.length > 0 && (
        <div>
          <h4 className="text-sm font-bold text-green-400 uppercase tracking-widest mb-3">
            Why this matters
          </h4>
          <div className="space-y-3">
            {reasons.map((reason, idx) => (
              <div
                key={idx}
                className="bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-sm text-gray-300"
              >
                • {reason}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ACTIONS */}
      {actions.length > 0 && (
        <div>
          <h4 className="text-sm font-bold text-green-400 uppercase tracking-widest mb-3">
            Suggested Action
          </h4>
          <div className="space-y-3">
            {actions.map((action, idx) => (
              <div
                key={idx}
                className="bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-sm text-gray-300"
              >
                → {action}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* OUTCOME */}
      {outcome && (
        <div className="bg-gradient-to-r from-green-900 to-green-800 border border-green-500 rounded-2xl p-5">
          <div className="text-xs text-green-300 font-bold uppercase tracking-widest mb-2">
            Expected Outcome
          </div>
          <p className="text-white font-semibold leading-7">{outcome}</p>
        </div>
      )}

      {/* SOURCE CHIPS */}
      {sources.length > 0 && <SourceChips sources={sources} />}
    </div>
  );
}