import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Panorama360 from "../components/Panorama360";
import PriceReveal from "../components/PriceReveal";
import { api, formatPrice } from "../lib/api";
import { MapPin, BedDouble, Bath, Maximize2, Car, Compass, Share2, Copy, Heart, Phone, Building2, CheckCircle2, Facebook, Twitter, MessageCircle, Navigation } from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../components/ui/dialog";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { useToast } from "../hooks/use-toast";

export default function PropertyDetail() {
  const { idOrSlug } = useParams();
  const { toast } = useToast();
  const [prop, setProp] = useState(null);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState(0);
  const [shareOpen, setShareOpen] = useState(false);
  const [inqOpen, setInqOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  useEffect(() => {
    setLoading(true);
    api.get(`/properties/${idOrSlug}`)
      .then((r) => setProp(r.data))
      .catch(() => setProp(null))
      .finally(() => setLoading(false));
  }, [idOrSlug]);

  const shareUrl = typeof window !== "undefined" ? `${window.location.origin}/property/${prop?.slug || prop?.id}` : "";

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      toast({ title: "Link copied", description: "Share it with anyone." });
    } catch {
      toast({ title: "Copy failed", description: shareUrl });
    }
  };

  const submitInquiry = async (e) => {
    e.preventDefault();
    try {
      await api.post("/inquiries", { propertyId: prop.id, ...form });
      toast({ title: "Inquiry sent", description: "The owner will contact you shortly." });
      setInqOpen(false);
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch {
      toast({ title: "Something went wrong", description: "Please try again later." });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="h-96 bg-gray-100 rounded-xl animate-pulse" />
        </div>
      </div>
    );
  }

  if (!prop) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="max-w-7xl mx-auto px-6 py-20 text-center">
          <h1 className="text-2xl font-bold text-gray-900">Property not found</h1>
          <Link to="/" className="text-[#006AFF] font-semibold mt-2 inline-block">Back to home</Link>
        </div>
      </div>
    );
  }

  const mainImg = prop.images?.[active] || prop.images?.[0];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Breadcrumb */}
        <div className="text-sm text-gray-600 mb-4">
          <Link to="/" className="hover:text-[#006AFF]">Home</Link>
          <span className="mx-2">/</span>
          <Link to={`/search?city=${prop.city}`} className="hover:text-[#006AFF]">{prop.city}</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">{prop.locality}</span>
        </div>

        {/* GALLERY */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-2 rounded-xl overflow-hidden">
          <div className="md:col-span-3 aspect-[16/10] bg-gray-100">
            <img src={mainImg} alt={prop.title} className="w-full h-full object-cover" />
          </div>
          <div className="grid grid-cols-4 md:grid-cols-1 gap-2 md:aspect-auto">
            {(prop.images || []).slice(0, 4).map((im, i) => (
              <button key={i} onClick={() => setActive(i)} className={`aspect-square md:aspect-auto md:h-full overflow-hidden rounded-md ${active===i ? "ring-2 ring-[#006AFF]" : ""}`}>
                <img src={im} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8 mt-8">
          {/* MAIN */}
          <div>
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <div className="flex gap-2 mb-2">
                  {prop.listingType === "rent" ? (
                    <Badge className="bg-emerald-600 hover:bg-emerald-600 text-white border-0">For Rent</Badge>
                  ) : (
                    <Badge className="bg-[#006AFF] hover:bg-[#006AFF] text-white border-0">For Sale</Badge>
                  )}
                  {prop.panoramaUrl && <Badge className="bg-gray-900 hover:bg-gray-900 text-white border-0">360° tour available</Badge>}
                  {prop.featured && <Badge className="bg-amber-500 hover:bg-amber-500 text-white border-0">Featured</Badge>}
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Price on request</h1>
                <div className="mt-2 text-gray-700">{prop.title}</div>
                <div className="mt-1 text-sm text-gray-600 flex items-center gap-1"><MapPin className="w-4 h-4" /> {prop.address}</div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="icon" onClick={() => toast({ title: "Saved" })}><Heart className="w-4 h-4" /></Button>
                <Dialog open={shareOpen} onOpenChange={setShareOpen}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="zbtn"><Share2 className="w-4 h-4 mr-1" /> Share</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader><DialogTitle>Share this property</DialogTitle></DialogHeader>
                    <div className="space-y-3">
                      <div className="flex gap-2">
                        <Input readOnly value={shareUrl} className="font-mono text-xs" />
                        <Button onClick={copyLink} className="bg-[#006AFF] hover:bg-[#0055cc] text-white"><Copy className="w-4 h-4 mr-1" /> Copy</Button>
                      </div>
                      {prop.lat && prop.lng && (
                        <a
                          href={`https://www.google.com/maps?q=${prop.lat},${prop.lng}`}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-2 border rounded-md p-3 hover:bg-gray-50 zbtn"
                        >
                          <Navigation className="w-5 h-5 text-[#006AFF]" />
                          <div className="flex-1">
                            <div className="font-semibold text-sm text-gray-900">Share location on Google Maps</div>
                            <div className="text-xs text-gray-500 font-mono">{prop.lat.toFixed(5)}, {prop.lng.toFixed(5)}</div>
                          </div>
                          <span className="text-xs font-semibold text-[#006AFF]">Open &rarr;</span>
                        </a>
                      )}
                      <div className="grid grid-cols-3 gap-2">
                        <a target="_blank" rel="noreferrer" href={`https://wa.me/?text=${encodeURIComponent(`${prop.title} — ${shareUrl}`)}`} className="border rounded-md py-2 text-center text-sm hover:bg-gray-50 zbtn flex items-center justify-center gap-1"><MessageCircle className="w-4 h-4 text-emerald-600" /> WhatsApp</a>
                        <a target="_blank" rel="noreferrer" href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(prop.title)}`} className="border rounded-md py-2 text-center text-sm hover:bg-gray-50 zbtn flex items-center justify-center gap-1"><Twitter className="w-4 h-4 text-sky-500" /> Twitter</a>
                        <a target="_blank" rel="noreferrer" href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`} className="border rounded-md py-2 text-center text-sm hover:bg-gray-50 zbtn flex items-center justify-center gap-1"><Facebook className="w-4 h-4 text-blue-600" /> Facebook</a>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>

            {/* KEY STATS */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
              {[
                { icon: BedDouble, label: "Bedrooms", value: prop.bhk },
                { icon: Bath, label: "Bathrooms", value: prop.bathrooms },
                { icon: Maximize2, label: "Area", value: `${prop.areaSqft} sqft` },
                { icon: Car, label: "Parking", value: prop.parking || 1 },
              ].map((s, i) => (
                <div key={i} className="border border-gray-200 rounded-lg p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#006AFF]/10 text-[#006AFF] flex items-center justify-center"><s.icon className="w-5 h-5" /></div>
                  <div>
                    <div className="text-xs text-gray-500">{s.label}</div>
                    <div className="font-semibold text-gray-900">{s.value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* PRICE REVEAL (contact-gated) */}
            <PriceReveal property={prop} />

            {/* TABS */}
            <div className="mt-8">
              <Tabs defaultValue="overview">
                <TabsList className="bg-gray-100">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="tour">360° Tour</TabsTrigger>
                  <TabsTrigger value="amenities">Amenities</TabsTrigger>
                  <TabsTrigger value="map">Map</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="pt-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">About this property</h3>
                  <p className="text-gray-700 leading-relaxed">{prop.description}</p>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
                    {[
                      ["Property type", prop.propertyType],
                      ["Furnishing", prop.furnishing],
                      ["Age", `${prop.ageYears} years`],
                      ["Floor", prop.floor],
                      ["Facing", prop.facing],
                      ["Listed by", prop.postedBy],
                    ].map(([k, v]) => (
                      <div key={k}>
                        <div className="text-xs text-gray-500">{k}</div>
                        <div className="font-semibold text-gray-900 capitalize">{v}</div>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="tour" className="pt-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2"><Compass className="w-5 h-5 text-[#006AFF]" /> Immersive 360° walk-through</h3>
                  <Panorama360 src={prop.panoramaUrl} />
                  <p className="text-xs text-gray-500 mt-2">Drag to look around • Scroll to zoom • Auto-rotating tour</p>
                </TabsContent>

                <TabsContent value="amenities" className="pt-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Amenities</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {(prop.amenities || []).map((a) => (
                      <div key={a} className="flex items-center gap-2 text-gray-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" /> {a}
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="map" className="pt-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-3">Location</h3>
                  <div className="aspect-[16/9] bg-gray-100 rounded-xl overflow-hidden">
                    <iframe
                      title="map"
                      className="w-full h-full"
                      src={`https://www.google.com/maps?q=${encodeURIComponent(prop.address)}&output=embed`}
                      loading="lazy"
                    />
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>

          {/* SIDE PANEL */}
          <aside className="lg:sticky lg:top-20 h-fit">
            <div className="border border-gray-200 rounded-xl p-5">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#006AFF] text-white flex items-center justify-center font-bold">
                  {prop.postedByName?.split(" ").map(w=>w[0]).slice(0,2).join("")}
                </div>
                <div>
                  <div className="text-xs text-gray-500">Listed by {prop.postedBy}</div>
                  <div className="font-semibold text-gray-900">{prop.postedByName}</div>
                </div>
              </div>
              <div className="mt-4 space-y-2">
                <a href={`tel:${prop.postedByPhone}`} className="w-full block">
                  <Button className="w-full bg-[#006AFF] hover:bg-[#0055cc] text-white zbtn"><Phone className="w-4 h-4 mr-1" /> Call {prop.postedByPhone}</Button>
                </a>
                <Dialog open={inqOpen} onOpenChange={setInqOpen}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="w-full zbtn"><Building2 className="w-4 h-4 mr-1" /> Request a visit</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader><DialogTitle>Request a site visit</DialogTitle></DialogHeader>
                    <form onSubmit={submitInquiry} className="space-y-3">
                      <div>
                        <Label>Full name</Label>
                        <Input required value={form.name} onChange={(e)=>setForm({...form, name: e.target.value})} />
                      </div>
                      <div>
                        <Label>Email</Label>
                        <Input type="email" required value={form.email} onChange={(e)=>setForm({...form, email: e.target.value})} />
                      </div>
                      <div>
                        <Label>Phone</Label>
                        <Input required value={form.phone} onChange={(e)=>setForm({...form, phone: e.target.value})} />
                      </div>
                      <div>
                        <Label>Message (optional)</Label>
                        <Textarea rows={3} value={form.message} onChange={(e)=>setForm({...form, message: e.target.value})} />
                      </div>
                      <Button type="submit" className="w-full bg-[#006AFF] hover:bg-[#0055cc] text-white">Send inquiry</Button>
                    </form>
                  </DialogContent>
                </Dialog>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200 text-xs text-gray-500">
                Property ID: <span className="font-mono">{prop.id.slice(0,8)}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <Footer />
    </div>
  );
}
