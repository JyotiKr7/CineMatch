import React, { useState, useEffect } from "react";
import { Users, Share2, MessageSquare, Clipboard, Film, Search } from "lucide-react";

export default function SocialHub({ currentUser, movies }: { currentUser: any; movies: any[] }) {
  const [friends, setFriends] = useState<string[]>(["sarah_k", "john_doe", "anime_lover"]);
  const [selectedFriend, setSelectedFriend] = useState("sarah_k");
  const [selectedMovieId, setSelectedMovieId] = useState("");
  const [message, setMessage] = useState("");
  const [notif, setNotif] = useState("");

  const [receivedRecs, setReceivedRecs] = useState<any[]>([]);

  const fetchReceivedRecommendations = async () => {
    if (!currentUser) return;
    try {
      const response = await fetch(`/api/social/share/${currentUser.username}`);
      const data = await response.json();
      setReceivedRecs(data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const handleShare = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMovieId || !selectedFriend) return;

    try {
      const response = await fetch("/api/social/share", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fromUser: currentUser.username,
          toUser: selectedFriend,
          movieId: selectedMovieId,
          message
        })
      });

      if (response.ok) {
        setNotif("Cinema Recommendation dispatched successfully!");
        setMessage("");
        setTimeout(() => setNotif(""), 3000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchReceivedRecommendations();
    // Poll every 5s for collaborative friend additions
    const timer = setInterval(fetchReceivedRecommendations, 5000);
    return () => clearInterval(timer);
  }, [currentUser]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Send Recommendation Block */}
      <div className="bg-[#0B0F19]/90 border border-gray-800 rounded-xl p-5 shadow-xl flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Share2 size={18} className="text-violet-400" />
            <h3 className="text-sm font-sans font-bold text-white tracking-tight uppercase">Recommend to Friends</h3>
          </div>
          <p className="text-xs text-gray-400 leading-relaxed mb-4">
            Bypass heavy algorithmic curation! Instantly co-share any movie from our catalog with friends alongside a custom overlay message.
          </p>

          <form onSubmit={handleShare} className="space-y-4 text-xs font-sans">
            <div className="space-y-1">
              <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">Target Recipient</label>
              <select
                value={selectedFriend}
                onChange={(e) => setSelectedFriend(e.target.value)}
                className="w-full bg-[#111625] border border-gray-800 focus:border-violet-500 rounded-md py-2 px-3 text-[13px] text-white focus:outline-none"
              >
                {friends.filter((f) => f !== currentUser?.username).map((friend) => (
                  <option key={friend} value={friend}>
                    {friend}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">Target Film Choice</label>
              <select
                value={selectedMovieId}
                onChange={(e) => setSelectedMovieId(e.target.value)}
                required
                className="w-full bg-[#111625] border border-gray-800 focus:border-violet-500 rounded-md py-2 px-3 text-[13px] text-white focus:outline-none"
              >
                <option value="">-- Choose movie --</option>
                {movies.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.title} ({m.releaseYear})
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">Co-sharing Caption</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Why should they watch this? e.g. This screenplay matches your Sci-Fi thesis!"
                className="w-full h-20 bg-[#111625] border border-gray-800 focus:border-violet-500 rounded-md py-2 px-3 text-[13px] text-white focus:outline-none resize-none"
              />
            </div>

            {notif && (
              <p className="text-[11px] font-mono font-semibold text-emerald-400 bg-emerald-950/40 border border-emerald-900/40 px-3 py-2 rounded">
                ✓ {notif}
              </p>
            )}

            <button
              type="submit"
              disabled={!selectedMovieId}
              className="w-full py-2.5 bg-violet-600 hover:bg-violet-500 font-semibold text-white rounded-lg transition duration-300 disabled:opacity-50"
            >
              Dispatch Recommendation
            </button>
          </form>
        </div>
      </div>

      {/* Received Recommendations Block */}
      <div className="bg-[#0B0F19]/90 border border-gray-800 rounded-xl p-5 shadow-xl flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Clipboard size={18} className="text-emerald-400" />
            <h3 className="text-sm font-sans font-bold text-white tracking-tight uppercase">Received Shared Feeds</h3>
          </div>
          <p className="text-xs text-gray-400 leading-relaxed mb-4">
            Incoming collaborative watch feeds received directly from active CineMatch friend circles.
          </p>

          <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
            {receivedRecs.length === 0 ? (
              <div className="text-center py-10 font-mono text-xs text-gray-500 border border-dashed border-gray-800 rounded-lg">
                No active friend shares yet. Run a demo by signing in as 'john_doe' and sharing to '${currentUser?.username || "sarah_k"}'!
              </div>
            ) : (
              receivedRecs.map((rec) => {
                const film = movies.find((m) => m.id === rec.movieId);
                return (
                  <div
                    key={rec.id}
                    className="p-3 bg-[#111625] border border-gray-800 rounded-lg space-y-2 relative"
                  >
                    <div className="flex justify-between items-start">
                      <span className="text-[10px] font-mono text-violet-400 font-semibold uppercase">
                        From: {rec.fromUser}
                      </span>
                      <span className="text-[9px] font-mono text-gray-500">
                        {new Date(rec.timestamp).toLocaleTimeString()}
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5 bg-black/40 p-2 rounded">
                      <Film size={14} className="text-rose-400" />
                      <span className="text-[12px] font-bold text-white">
                        {film ? `${film.title} (${film.releaseYear})` : "Syncing film catalog..."}
                      </span>
                    </div>

                    {rec.message && (
                      <p className="text-xs text-gray-300 italic pl-2 border-l border-violet-500/50">
                        "{rec.message}"
                      </p>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
