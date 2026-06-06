interface FeatureImportance {
  name: string;
  weight: number;
}

interface RecommendationGaugeProps {
  confidenceScore: number;
  reason: string;
  factors: FeatureImportance[];
}

export default function RecommendationGauge({
  confidenceScore,
  reason,
  factors
}: RecommendationGaugeProps) {
  // Determine color matching confidence spectrum
  let statusColor = "from-red-500 to-amber-500";
  let textColor = "text-amber-400";
  if (confidenceScore >= 80) {
    statusColor = "from-emerald-500 to-violet-600";
    textColor = "text-emerald-400";
  } else if (confidenceScore >= 60) {
    statusColor = "from-indigo-500 to-violet-500";
    textColor = "text-violet-400";
  }

  return (
    <div className="bg-[#0C101A] border border-gray-800/80 rounded-xl p-5 shadow-inner">
      <div className="flex flex-col sm:flex-row items-center gap-6 justify-between">
        {/* Radial Percent Meter */}
        <div className="relative w-28 h-28 flex items-center justify-center flex-shrink-0">
          <svg className="absolute inset-0 w-full h-full transform -rotate-90">
            {/* Background Path */}
            <circle
              cx="56"
              cy="56"
              r="45"
              stroke="#1F2937"
              strokeWidth="9"
              fill="transparent"
            />
            {/* Active Path */}
            <circle
              cx="56"
              cy="56"
              r="45"
              stroke="url(#gradientGauge)"
              strokeWidth="9"
              fill="transparent"
              strokeDasharray={2 * Math.PI * 45}
              strokeDashoffset={2 * Math.PI * 45 * (1 - confidenceScore / 100)}
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="gradientGauge" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8B5CF6" />
                <stop offset="100%" stopColor="#10B981" />
              </linearGradient>
            </defs>
          </svg>
          <div className="text-center z-10 flex flex-col justify-center items-center">
            <span className="text-2xl font-bold font-mono tracking-tight text-white">{confidenceScore}%</span>
            <span className="text-[9px] uppercase font-mono tracking-wider text-gray-500">CineMatch Match</span>
          </div>
        </div>

        {/* Reason Explanation */}
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-1.5 py-0.5 rounded text-[9px] font-semibold bg-violet-950/50 border border-violet-800/50 text-violet-300 font-mono">
              Explainable AI (XAI)
            </span>
            <span className={`text-[11px] font-semibold font-mono ${textColor}`}>
              {confidenceScore >= 80 ? "Critical Connection" : "Recommended Fit"}
            </span>
          </div>
          <p className="text-[13px] text-gray-300 leading-relaxed italic">
            "{reason}"
          </p>
        </div>
      </div>

      {/* Model Weights / Parameter Contributions */}
      <div className="mt-5 border-t border-gray-900 pt-4">
        <h4 className="text-[10px] uppercase font-mono text-gray-500 tracking-wider mb-2.5">
          Recommendation Pipeline Weights & Feature Importance (Shapley approximation)
        </h4>
        <div className="space-y-2">
          {factors.map((f, idx) => (
            <div key={idx} className="space-y-1">
              <div className="flex justify-between text-[11px] font-mono text-gray-400">
                <span>{f.name}</span>
                <span>{f.weight}%</span>
              </div>
              <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-violet-600 to-indigo-500 rounded-full transition-all duration-1000"
                  style={{ width: `${f.weight}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
