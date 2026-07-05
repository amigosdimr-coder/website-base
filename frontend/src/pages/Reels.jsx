import React, { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { api } from "../lib/api";
import { Heart, MessageCircle, Share2, Volume2, VolumeX, MapPin, Home as HomeIcon } from "lucide-react";
import { Button } from "../components/ui/button";
import { useToast } from "../hooks/use-toast";

const getYouTubeEmbed = (url, muted = true) => {
  if (!url) return url;
  const sep = url.includes("?") ? "&" : "?";
  return `${url}${sep}autoplay=1&mute=${muted?1:0}&loop=1&controls=0&modestbranding=1&playsinline=1&rel=0`;
};

export default function Reels() {
  const [reels, setReels] = useState([]);
  const [muted, setMuted] = useState(true);
  const [activeIdx, setActiveIdx] = useState(0);
  const [liked, setLiked] = useState({});
  const containerRef = useRef(null);
  const { reelId } = useParams();
  const { toast } = useToast();

  useEffect(() => {
    api.get("/reels").then((r) => setReels(r.data)).catch(() => {});
  }, []);

  useEffect(() => {
    if (!reelId || reels.length === 0) return;
    const idx = reels.findIndex((r) => r.id === reelId);
    if (idx >= 0) {
      setActiveIdx(idx);
      const el = document.getElementById(`reel-${idx}`);
      el?.scrollIntoView({ behavior: "smooth" });
    }
  }, [reelId, reels]);

  const onScroll = () => {
    if (!containerRef.current) return;
    const items = containerRef.current.querySelectorAll(".reel-item");
    let bestIdx = 0;
    let bestDist = Infinity;
    const midpoint = containerRef.current.scrollTop + containerRef.current.clientHeight / 2;
    items.forEach((it, i) => {
      const d = Math.abs(it.offsetTop + it.clientHeight / 2 - midpoint);
      if (d < bestDist) { bestDist = d; bestIdx = i; }
    });
    setActiveIdx(bestIdx);
  };

  const like = async (id) => {
    setLiked((prev) => ({ ...prev, [id]: !prev[id] }));
    try { await api.post(`/reels/${id}/like`); } catch (_) { /* ignore */ }
  };

  const share = async (r) => {
    const url = `${window.location.origin}/reels/${r.id}`;
    try {
      if (navigator.share) await navigator.share({ title: r.title, url });
      else {
        await navigator.clipboard.writeText(url);
        toast({ title: "Link copied", description: url });
      }
    } catch (_) { /* ignore */ }
  };

  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <div ref={containerRef} onScroll={onScroll} className="reel-scroll bg-black flex flex-col items-center">
        {reels.map((r, i) => {
          const active = i === activeIdx;
          return (
            <div key={r.id} id={`reel-${i}`} className="reel-item w-full flex items-center justify-center py-4" style={{ height: "calc(100vh - 64px)" }}>
              <div className="relative bg-black rounded-2xl overflow-hidden shadow-2xl" style={{ width: "min(420px, 100vw - 24px)", height: "calc(100vh - 96px)" }}>
                {active ? (
                  r.videoType === "youtube" ? (
                    <iframe
                      title={r.title}
                      src={getYouTubeEmbed(r.videoUrl, muted)}
                      allow="autoplay; encrypted-media; picture-in-picture"
                      className="absolute inset-0 w-full h-full"
                      style={{ transform: "scale(1.5)" }}
                    />
                  ) : (
                    <video src={r.videoUrl} autoPlay muted={muted} loop playsInline className="absolute inset-0 w-full h-full object-cover" />
                  )
                ) : (
                  <img src={r.thumbnailUrl} alt={r.title} className="absolute inset-0 w-full h-full object-cover" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/40 pointer-events-none" />

                {/* Right rail actions */}
                <div className="absolute right-3 bottom-24 flex flex-col gap-4 items-center">
                  <button onClick={() => like(r.id)} className="flex flex-col items-center text-white">
                    <div className={`w-11 h-11 rounded-full flex items-center justify-center ${liked[r.id] ? "bg-red-500" : "bg-white/20 backdrop-blur"}`}>
                      <Heart className={`w-5 h-5 ${liked[r.id] ? "fill-white" : ""}`} />
                    </div>
                    <span className="text-xs mt-1">{(r.likes || 0) + (liked[r.id] ? 1 : 0)}</span>
                  </button>
                  <button className="flex flex-col items-center text-white">
                    <div className="w-11 h-11 rounded-full bg-white/20 backdrop-blur flex items-center justify-center"><MessageCircle className="w-5 h-5" /></div>
                    <span className="text-xs mt-1">{r.comments}</span>
                  </button>
                  <button onClick={() => share(r)} className="flex flex-col items-center text-white">
                    <div className="w-11 h-11 rounded-full bg-white/20 backdrop-blur flex items-center justify-center"><Share2 className="w-5 h-5" /></div>
                    <span className="text-xs mt-1">Share</span>
                  </button>
                  <button onClick={() => setMuted(!muted)} className="flex flex-col items-center text-white">
                    <div className="w-11 h-11 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">{muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}</div>
                  </button>
                </div>

                {/* Bottom info */}
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-xs font-bold">R</div>
                    <span className="text-sm font-semibold">@{r.author}</span>
                    <span className="text-xs bg-[#006AFF] px-2 py-0.5 rounded-full ml-1">{r.price}</span>
                  </div>
                  <div className="font-bold text-lg leading-snug">{r.title}</div>
                  <div className="text-sm text-white/85 mt-1 line-clamp-2">{r.caption}</div>
                  <div className="mt-2 flex items-center gap-3 text-xs text-white/70">
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {r.city}</span>
                    {r.propertyId && (
                      <Button size="sm" className="h-7 bg-white text-black hover:bg-gray-100">
                        <HomeIcon className="w-3 h-3 mr-1" /> View property
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
