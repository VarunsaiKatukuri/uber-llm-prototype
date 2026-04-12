type SourceChipsProps = {
  sources: string[];
};

export default function SourceChips({ sources }: SourceChipsProps) {
  if (!sources || sources.length === 0) return null;

  return (
    <div className="mt-6">
      <div className="text-xs text-green-400 font-bold uppercase tracking-widest mb-3">
        Retrieved From
      </div>

      <div className="flex flex-wrap gap-2">
        {sources.map((src, idx) => (
          <span
            key={idx}
            className="bg-gray-900 border border-gray-800 text-gray-300 text-xs px-3 py-1 rounded-full"
          >
            {formatSourceName(src)}
          </span>
        ))}
      </div>
    </div>
  );
}

// 🔥 Beautify names
function formatSourceName(name: string) {
  return name
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}