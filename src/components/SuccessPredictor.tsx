import { useState, useEffect } from "react";
import { Sparkles, DollarSign, Award, Target, HelpCircle } from "lucide-react";

export default function SuccessPredictor() {
  const [genre, setGenre] = useState("Sci-Fi");
  const [castPower, setCastPower] = useState(75);
  const [directorReputation, setDirectorReputation] = useState(80);
  const [budget, setBudget] = useState(120);
  const [sentiment, setSentiment] = useState(85);

  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<{
    score: number;
    boxOfficeEst: number;
    boxOfficeProb: string;
  } | null>(null);

  const runPrediction = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/ml/predict-success", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          genre,
          castPower,
          directorReputation,
          budget,
          platformSentimentRatio: sentiment / 100
        })
      });
      const data = await response.json();
      setResults(data);
    } catch (err) {
      console.error("Failed to predict success", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const handler = setTimeout(() => {
      runPrediction();
    }, 400);
    return () => clearTimeout(handler);
  }, [genre, castPower, directorReputation, budget, sentiment]);

  return (
    <div className="bg-[#0B0F19]/90 border border-gray-800 rounded-xl p-6 shadow-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 p-5 opacity-5">
        <Sparkles size={80} className="text-violet-500 animate-pulse" />
      </div>

      <div className="flex items-center gap-2 mb-3">
        <Sparkles size={18} className="text-violet-400" />
        <h3 className="text-lg font-sans font-bold text-white tracking-tight">AI Movie Success Predictor</h3>
      </div>
      <p className="text-xs text-gray-400 leading-relaxed mb-6">
        Simulate box office potential, expected global performance and digital platform reception using our regression decision trees trained on IMDb and BoxOfficeMojo statistics.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Sliders Container */}
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-[11px] font-mono text-gray-400 uppercase tracking-wider block">
              Primary Genre Coefficient
            </label>
            <select
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              className="w-full bg-[#111625] border border-gray-800 focus:border-violet-500 rounded-md py-2 px-3 text-[13px] text-white focus:outline-none focus:ring-1 focus:ring-violet-500"
            >
              {["Sci-Fi", "Action", "Drama", "Comedy", "Thriller", "Horror", "Animation", "Adventure"].map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-[11px] font-mono text-gray-400">
              <span className="uppercase tracking-wider">Cast Star Power Rating</span>
              <span className="text-violet-400 font-semibold">{castPower}/100</span>
            </div>
            <input
              type="range"
              min="10"
              max="100"
              value={castPower}
              onChange={(e) => setCastPower(Number(e.target.value))}
              className="w-full accent-violet-500 cursor-pointer h-1.5 bg-gray-800 rounded-lg appearance-none"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-[11px] font-mono text-gray-400">
              <span className="uppercase tracking-wider">Director Reputation Score</span>
              <span className="text-violet-400 font-semibold">{directorReputation}/100</span>
            </div>
            <input
              type="range"
              min="10"
              max="100"
              value={directorReputation}
              onChange={(e) => setDirectorReputation(Number(e.target.value))}
              className="w-full accent-violet-500 cursor-pointer h-1.5 bg-gray-800 rounded-lg appearance-none"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-[11px] font-mono text-gray-400">
              <span className="uppercase tracking-wider">Production Budget ($ Millions)</span>
              <span className="text-violet-400 font-semibold">${budget}M</span>
            </div>
            <input
              type="range"
              min="5"
              max="300"
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              className="w-full accent-violet-500 cursor-pointer h-1.5 bg-gray-800 rounded-lg appearance-none"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-[11px] font-mono text-gray-400">
              <span className="uppercase tracking-wider">Assumed Positive Sentiment Ratio</span>
              <span className="text-violet-400 font-semibold">{sentiment}%</span>
            </div>
            <input
              type="range"
              min="10"
              max="100"
              value={sentiment}
              onChange={(e) => setSentiment(Number(e.target.value))}
              className="w-full accent-violet-500 cursor-pointer h-1.5 bg-gray-800 rounded-lg appearance-none"
            />
          </div>
        </div>

        {/* Prediction Results Display */}
        <div className="bg-[#0C101A] border border-gray-800 rounded-xl p-5 flex flex-col justify-center relative overflow-hidden">
          {loading ? (
            <div className="text-center py-6">
              <div className="w-8 h-8 rounded-full border-2 border-violet-500 border-t-transparent animate-spin mx-auto mb-2" />
              <p className="text-[11px] font-mono text-gray-400 uppercase tracking-widest">Running XGBoost Regression...</p>
            </div>
          ) : results ? (
            <div className="space-y-5 animate-fade-in">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[9px] font-mono bg-emerald-950/40 text-emerald-400 border border-emerald-900/40 px-2 py-0.5 rounded-full uppercase">
                    AI Forecast
                  </span>
                  <h4 className="text-[13px] font-sans font-bold text-gray-400 mt-1 uppercase tracking-wider">
                    Expected Popularity index
                  </h4>
                </div>
                <div className="text-right">
                  <span className="text-3xl font-mono font-bold text-white tracking-tight">{results.score}</span>
                  <span className="text-xs font-mono text-gray-500">/100</span>
                </div>
              </div>

              {/* Progress Slider Bar to reflect score */}
              <div className="w-full h-2.5 bg-gray-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-violet-600 to-emerald-400 transition-all duration-500"
                  style={{ width: `${results.score}%` }}
                />
              </div>

              <div className="grid grid-cols-2 gap-4 pt-3 border-t border-gray-900">
                <div>
                  <div className="flex items-center gap-1 mb-1">
                    <DollarSign size={13} className="text-emerald-400/80" />
                    <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">Box Office Est.</span>
                  </div>
                  <p className="text-lg font-bold text-white font-mono tracking-tight">
                    ${results.boxOfficeEst} Million
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-1 mb-1">
                    <Award size={13} className="text-violet-400" />
                    <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">Return multiplier</span>
                  </div>
                  <p className="text-xs font-semibold text-gray-200">
                    {results.boxOfficeEst / budget >= 2.0
                      ? `${(results.boxOfficeEst / budget).toFixed(1)}x (Highly Profitable)`
                      : `${(results.boxOfficeEst / budget).toFixed(1)}x (Stable performance)`}
                  </p>
                </div>
              </div>

              <div className="bg-[#111520] border border-gray-800/60 p-3 rounded-lg flex items-start gap-2.5">
                <Target size={15} className="text-violet-400 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-wider text-gray-500 block">Probability Tier</span>
                  <p className="text-xs font-semibold text-gray-300 transition-opacity duration-300">
                    {results.boxOfficeProb}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-6 text-gray-500 font-mono text-xs">
              <HelpCircle size={32} className="mx-auto mb-2 text-gray-700" />
              Adjust input sliders to estimate box office yields.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
