import React, { useEffect, useState } from "react";
import { api, formatPrice } from "../lib/api";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Lock, Eye, IndianRupee, Wallet } from "lucide-react";
import { useToast } from "../hooks/use-toast";

const STORAGE_KEY = "residin_revealed_props";

function isRevealed(id) {
  try {
    const set = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return set.includes(id);
  } catch {
    return false;
  }
}
function markRevealed(id) {
  try {
    const set = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"));
    set.add(id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(set)));
  } catch {
    /* ignore */
  }
}

export default function PriceReveal({ property }) {
  const { toast } = useToast();
  const [revealed, setRevealed] = useState(false);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (property?.id && isRevealed(property.id)) setRevealed(true);
  }, [property?.id]);

  if (!property) return null;
  const forRent = property.listingType === "rent";
  const priceText = formatPrice(property.price, property.listingType);
  // rough deposit heuristic for rentals: 3 months
  const depositText = forRent ? formatPrice(property.price * 3, "rent-deposit").replace("/mo", "") : null;

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone) {
      toast({ title: "Please fill all details" });
      return;
    }
    setBusy(true);
    try {
      await api.post("/leads", { propertyId: property.id, ...form, intent: "price_reveal" });
      markRevealed(property.id);
      setRevealed(true);
      setOpen(false);
      toast({ title: "Price unlocked \u2728", description: forRent ? "Rent & deposit are now visible." : "The sale price is now visible." });
    } catch {
      toast({ title: "Could not unlock", description: "Please try again." });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mt-6 border-2 border-dashed border-[#006AFF]/40 rounded-xl p-5 bg-[#006AFF]/5">
      {revealed ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg bg-[#006AFF] text-white flex items-center justify-center"><IndianRupee className="w-5 h-5" /></div>
            <div>
              <div className="text-xs text-gray-600">{forRent ? "Monthly rent" : "Sale price"}</div>
              <div className="text-2xl font-bold text-gray-900">{priceText}</div>
            </div>
          </div>
          {forRent && (
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-lg bg-emerald-600 text-white flex items-center justify-center"><Wallet className="w-5 h-5" /></div>
              <div>
                <div className="text-xs text-gray-600">Security deposit</div>
                <div className="text-2xl font-bold text-gray-900">{depositText}</div>
                <div className="text-xs text-gray-500">~3 months rent, negotiable</div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg bg-white text-[#006AFF] border border-[#006AFF] flex items-center justify-center"><Lock className="w-5 h-5" /></div>
            <div>
              <div className="font-bold text-gray-900">
                {forRent ? "See rent & security deposit" : "Reveal the sale price"}
              </div>
              <div className="text-sm text-gray-600">Share your contact so the owner can reach you back.</div>
            </div>
          </div>
          <Button onClick={() => setOpen(true)} className="bg-[#006AFF] hover:bg-[#0055cc] text-white zbtn">
            <Eye className="w-4 h-4 mr-1" /> {forRent ? "Show rent & deposit" : "Show sale price"}
          </Button>
        </div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{forRent ? "Get rent & deposit details" : "Get sale price details"}</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-gray-600">
            Please share your contact info — the owner will reach out with details for {property.title}.
          </p>
          <form onSubmit={submit} className="space-y-3 mt-2">
            <div>
              <Label>Full name</Label>
              <Input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div>
              <Label>Phone</Label>
              <Input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91 XXXXX XXXXX" />
            </div>
            <div>
              <Label>Email</Label>
              <Input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
            <Button disabled={busy} type="submit" className="w-full bg-[#006AFF] hover:bg-[#0055cc] text-white">
              {busy ? "Unlocking..." : `Unlock ${forRent ? "rent & deposit" : "price"}`}
            </Button>
            <p className="text-[11px] text-gray-500 text-center">By continuing you agree to be contacted by the listing owner.</p>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
