import { useState } from "react";
import { Network, Star, User, Film, HelpCircle } from "lucide-react";

interface Node {
  id: string;
  label: string;
  type: "director" | "actor" | "genre" | "movie";
  x: number;
  y: number;
}

interface Link {
  source: string;
  target: string;
}

export default function KnowledgeGraph({ onMovieSelect }: { onMovieSelect: (id: string) => void }) {
  const [selectedNode, setSelectedNode] = useState<string | null>("Nolan");

  // Coordinates optimized to render a beautiful constellation network
  const nodes: Node[] = [
    // Center Directors
    { id: "Nolan", label: "Christopher Nolan", type: "director", x: 250, y: 150 },
    { id: "Villeneuve", label: "Denis Villeneuve", type: "director", x: 450, y: 320 },
    { id: "Miyazaki", label: "Hayao Miyazaki", type: "director", x: 120, y: 320 },

    // Movies
    { id: "m1", label: "Interstellar", type: "movie", x: 180, y: 80 },
    { id: "m2", label: "Oppenheimer", type: "movie", x: 320, y: 80 },
    { id: "m3", label: "Dune: Part Two", type: "movie", x: 450, y: 220 },
    { id: "m4", label: "Spirited Away", type: "movie", x: 100, y: 220 },

    // Actors
    { id: "McConaughey", label: "Matthew McConaughey", type: "actor", x: 110, y: 50 },
    { id: "Murphy", label: "Cillian Murphy", type: "actor", x: 380, y: 50 },
    { id: "Zendaya", label: "Zendaya", type: "actor", x: 550, y: 250 },
    { id: "Chalamet", label: "Timothée Chalamet", type: "actor", x: 500, y: 150 },

    // Genres
    { id: "SciFi", label: "Sci-Fi", type: "genre", x: 320, y: 230 },
    { id: "Drama", label: "Drama", type: "genre", x: 270, y: 20 },
    { id: "Animation", label: "Animation", type: "genre", x: 150, y: 400 },
  ];

  const links: Link[] = [
    // Nolan connections
    { source: "Nolan", target: "m1" },
    { source: "Nolan", target: "m2" },
    { source: "m1", target: "McConaughey" },
    { source: "m1", target: "SciFi" },
    { source: "m2", target: "Murphy" },
    { source: "m2", target: "Drama" },
    { source: "Nolan", target: "SciFi" },

    // Villeneuve connections
    { source: "Villeneuve", target: "m3" },
    { source: "m3", target: "Chalamet" },
    { source: "m3", target: "Zendaya" },
    { source: "m3", target: "SciFi" },
    { source: "Chalamet", target: "Zendaya" },

    // Miyazaki connections
    { source: "Miyazaki", target: "m4" },
    { source: "m4", target: "Animation" },

    // Inter-genre connections
    { source: "SciFi", target: "Drama" },
  ];

  const isConnected = (nodeId: string) => {
    if (!selectedNode) return true;
    if (selectedNode === nodeId) return true;
    return links.some(
      (l) =>
        (l.source === selectedNode && l.target === nodeId) ||
        (l.target === selectedNode && l.source === nodeId)
    );
  };

  const handleNodeClick = (node: Node) => {
    setSelectedNode(node.id);
    if (node.type === "movie") {
      // Maps movie code node to actual ID
      const numId = node.id.replace("m", "");
      onMovieSelect(numId);
    }
  };

  return (
    <div className="bg-[#0B0F19]/90 border border-gray-800 rounded-xl p-6 shadow-xl flex flex-col h-full">
      <div className="flex items-center gap-2 mb-2">
        <Network size={18} className="text-violet-400" />
        <h3 className="text-lg font-sans font-bold text-white tracking-tight">Movie Knowledge Graph</h3>
      </div>
      <p className="text-xs text-gray-400 leading-relaxed mb-4">
        Interactive relational representation mapping connections between top directors, lead cast configurations, movie releases, and shared genre scopes. Click nodes to pivot!
      </p>

      {/* Connection Indicator Description */}
      <div className="flex flex-wrap gap-3 mb-4 text-[10px] font-mono border-b border-gray-900 pb-3">
        <div className="flex items-center gap-1.5 text-blue-400">
          <User size={13} />
          <span>Director</span>
        </div>
        <div className="flex items-center gap-1.5 text-emerald-400">
          <User size={13} />
          <span>Actor</span>
        </div>
        <div className="flex items-center gap-1.5 text-violet-400">
          <Film size={13} />
          <span>Movie</span>
        </div>
        <div className="flex items-center gap-1.5 text-[#FBBC05]">
          <Star size={13} />
          <span>Genre</span>
        </div>
      </div>

      {/* SVG Interactive Canvas */}
      <div className="relative bg-[#050810]/70 border border-gray-900/80 rounded-lg overflow-hidden flex-1 min-h-[360px] flex items-center justify-center">
        <svg
          viewBox="0 0 600 450"
          className="w-full h-full p-4"
          style={{ maxHeight: "400px" }}
        >
          {/* Draw Link Lines first to lay below nodes */}
          {links.map((link, idx) => {
            const srcNode = nodes.find((n) => n.id === link.source);
            const tgtNode = nodes.find((n) => n.id === link.target);
            if (!srcNode || !tgtNode) return null;

            const isHighlighted =
              selectedNode === link.source || selectedNode === link.target;

            return (
              <line
                key={idx}
                x1={srcNode.x}
                y1={srcNode.y}
                x2={tgtNode.x}
                y2={tgtNode.y}
                stroke={isHighlighted ? "#8B5CF6" : "#1F2937"}
                strokeWidth={isHighlighted ? "2.5" : "1.2"}
                strokeDasharray={isHighlighted ? "none" : "3,3"}
                className="transition-all duration-300"
              />
            );
          })}

          {/* Draw Interactive Nodes */}
          {nodes.map((node) => {
            const active = isConnected(node.id);
            const isSelf = selectedNode === node.id;

            // Define node style based on type
            let color = "fill-[#1E293B] stroke-gray-600";
            let fontColor = "fill-gray-400 font-normal";
            if (active) {
              if (node.type === "director") {
                color = "fill-blue-950 stroke-blue-500";
                fontColor = "fill-blue-300 font-semibold";
              } else if (node.type === "actor") {
                color = "fill-emerald-950 stroke-emerald-500";
                fontColor = "fill-emerald-300 font-semibold";
              } else if (node.type === "movie") {
                color = "fill-violet-950 stroke-violet-500";
                fontColor = "fill-violet-300 font-semibold";
              } else if (node.type === "genre") {
                color = "fill-amber-950 stroke-[#FBBC05]";
                fontColor = "fill-amber-300 font-semibold";
              }
            }

            return (
              <g
                key={node.id}
                transform={`translate(${node.x},${node.y})`}
                onClick={() => handleNodeClick(node)}
                className="cursor-pointer group transition-all duration-300"
                style={{ opacity: active ? 1.0 : 0.25 }}
              >
                {/* Visual Glow for selected Node */}
                {isSelf && (
                  <circle
                    r="19"
                    className="fill-none stroke-violet-500 stroke-[3px] animate-ping opacity-60"
                  />
                )}
                {/* Node circle */}
                <circle
                  r={isSelf ? 15 : 12}
                  className={`${color} stroke-[2px] transition-all duration-300 hover:scale-125`}
                />
                {/* Label text */}
                <text
                  y="26"
                  textAnchor="middle"
                  className={`${fontColor} text-[10px] select-none transition-all duration-300 font-mono`}
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Selected Hub HUD */}
        <div className="absolute bottom-3 left-3 bg-[#0B0F19]/95 border border-gray-800/80 p-2.5 rounded-md max-w-sm backdrop-blur-md">
          {selectedNode ? (
            <div className="space-y-0.5">
              <span className="text-[8px] uppercase tracking-wider font-mono text-gray-500">Selected Anchor</span>
              <p className="text-[11px] font-semibold text-white">
                {nodes.find((n) => n.id === selectedNode)?.label}
              </p>
              <p className="text-[9px] text-gray-400">
                Shows all connected entities. Clicking active titles pivots relationships immediately.
              </p>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <HelpCircle size={14} className="text-gray-500" />
              <p className="text-[9px] text-gray-400">Click any element node to map connections.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
