import React, { useEffect, useState } from "react";
import { api } from "../lib/api";
import { Star, Quote } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { useToast } from "../hooks/use-toast";

function Stars({ value, onChange, size = 4 }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          type="button"
          key={n}
          onClick={() => onChange?.(n)}
          className={onChange ? "cursor-pointer" : "cursor-default"}
          aria-label={`${n} star`}
        >
          <Star className={`w-${size} h-${size} ${n <= value ? "fill-amber-400 text-amber-400" : "text-gray-300"}`} />
        </button>
      ))}
    </div>
  );
}

export default function ReviewsSection() {
  const [reviews, setReviews] = useState([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", rating: 5, comment: "", city: "" });
  const { toast } = useToast();

  const load = () => api.get("/reviews").then((r) => setReviews(r.data)).catch(() => {});

  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.comment) return;
    try {
      await api.post("/reviews", form);
      toast({ title: "Thanks for your review!", description: "Your feedback keeps residin better." });
      setOpen(false);
      setForm({ name: "", rating: 5, comment: "", city: "" });
      load();
    } catch {
      toast({ title: "Could not submit", description: "Please try again." });
    }
  };

  const avg = reviews.length ? (reviews.reduce((s, r) => s + (r.rating || 0), 0) / reviews.length).toFixed(1) : "5.0";

  return (
    <section className="max-w-7xl mx-auto px-6 pt-16">
      <div className="flex items-end justify-between mb-6 flex-wrap gap-3">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">What our customers say</h2>
          <div className="flex items-center gap-3 mt-2">
            <Stars value={Math.round(Number(avg))} size={5} />
            <span className="text-sm text-gray-700"><b>{avg}</b> average · {reviews.length} reviews</span>
          </div>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" className="border-[#006AFF] text-[#006AFF] hover:bg-[#006AFF] hover:text-white zbtn">Write a review</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Share your residin.in experience</DialogTitle></DialogHeader>
            <form onSubmit={submit} className="space-y-3">
              <div>
                <Label>Your name</Label>
                <Input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div>
                <Label>City (optional)</Label>
                <Input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="e.g. Mumbai" />
              </div>
              <div>
                <Label className="block mb-1">Rating</Label>
                <Stars value={form.rating} onChange={(v) => setForm({ ...form, rating: v })} size={6} />
              </div>
              <div>
                <Label>Your review</Label>
                <Textarea required rows={4} value={form.comment} onChange={(e) => setForm({ ...form, comment: e.target.value })} placeholder="Tell us about your experience..." />
              </div>
              <Button type="submit" className="w-full bg-[#006AFF] hover:bg-[#0055cc] text-white">Post review</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {reviews.slice(0, 6).map((r) => (
          <div key={r.id} className="bg-white rounded-xl border border-gray-200 p-5 relative property-card">
            <Quote className="absolute top-4 right-4 w-6 h-6 text-[#006AFF]/15" />
            <div className="flex items-center gap-3">
              {r.avatar ? (
                <img src={r.avatar} alt={r.name} className="w-11 h-11 rounded-full object-cover" />
              ) : (
                <div className="w-11 h-11 rounded-full bg-[#006AFF] text-white flex items-center justify-center font-bold">
                  {r.name?.split(" ").map(w => w[0]).slice(0, 2).join("")}
                </div>
              )}
              <div>
                <div className="font-semibold text-gray-900">{r.name}</div>
                <div className="text-xs text-gray-500">{r.city}</div>
              </div>
            </div>
            <div className="mt-3"><Stars value={r.rating} /></div>
            <p className="text-sm text-gray-700 leading-relaxed mt-2">{r.comment}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
