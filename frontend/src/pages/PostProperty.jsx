import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { api } from "../lib/api";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { Button } from "../components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { useToast } from "../hooks/use-toast";
import { useNavigate } from "react-router-dom";
import { Building2, CheckCircle2 } from "lucide-react";

export default function PostProperty() {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "", description: "", price: 25000000, priceLabel: "",
    listingType: "sale", propertyType: "apartment", bhk: 2, bathrooms: 2,
    areaSqft: 1000, city: "Mumbai", locality: "", address: "",
    furnishing: "Semi-Furnished", images: [], amenities: [],
    postedByName: "", postedByPhone: "",
    panoramaUrl: "https://pannellum.org/images/alma.jpg",
  });
  const [imgInput, setImgInput] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const upd = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const addImage = () => {
    if (!imgInput) return;
    upd("images", [...form.images, imgInput]);
    setImgInput("");
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.city || !form.locality) {
      toast({ title: "Missing fields", description: "Title, city and locality are required" });
      return;
    }
    setSubmitting(true);
    try {
      const payload = { ...form, price: Number(form.price), bhk: Number(form.bhk), bathrooms: Number(form.bathrooms), areaSqft: Number(form.areaSqft) };
      if (payload.images.length === 0) {
        payload.images = ["https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200"];
      }
      const { data } = await api.post("/properties", payload);
      toast({ title: "Listing posted", description: "Redirecting to your listing..." });
      setTimeout(() => navigate(`/property/${data.slug}`), 700);
    } catch {
      toast({ title: "Failed to post", description: "Please try again" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-10">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-11 h-11 rounded-lg bg-[#006AFF] text-white flex items-center justify-center"><Building2 className="w-5 h-5" /></div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Post your property</h1>
            <p className="text-sm text-gray-600">Free listing on residin.in — reach lakhs of buyers and tenants</p>
          </div>
        </div>

        <form onSubmit={submit} className="bg-white border border-gray-200 rounded-xl p-6 md:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <Label>Listing title *</Label>
              <Input required value={form.title} onChange={(e) => upd("title", e.target.value)} placeholder="e.g. 3 BHK Sea-Facing Apartment in Bandra West" />
            </div>
            <div className="md:col-span-2">
              <Label>Description</Label>
              <Textarea rows={4} value={form.description} onChange={(e) => upd("description", e.target.value)} placeholder="Tell buyers about the highlights of your home..." />
            </div>
            <div>
              <Label>Listing type</Label>
              <Select value={form.listingType} onValueChange={(v) => upd("listingType", v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="sale">For sale</SelectItem>
                  <SelectItem value="rent">For rent</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Property type</Label>
              <Select value={form.propertyType} onValueChange={(v) => upd("propertyType", v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="apartment">Apartment</SelectItem>
                  <SelectItem value="villa">Villa</SelectItem>
                  <SelectItem value="independent">Independent</SelectItem>
                  <SelectItem value="plot">Plot</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Price (₹)</Label>
              <Input type="number" value={form.price} onChange={(e) => upd("price", e.target.value)} />
            </div>
            <div>
              <Label>Furnishing</Label>
              <Select value={form.furnishing} onValueChange={(v) => upd("furnishing", v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Fully-Furnished">Fully-Furnished</SelectItem>
                  <SelectItem value="Semi-Furnished">Semi-Furnished</SelectItem>
                  <SelectItem value="Unfurnished">Unfurnished</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>BHK</Label>
              <Input type="number" value={form.bhk} onChange={(e) => upd("bhk", e.target.value)} />
            </div>
            <div>
              <Label>Bathrooms</Label>
              <Input type="number" value={form.bathrooms} onChange={(e) => upd("bathrooms", e.target.value)} />
            </div>
            <div>
              <Label>Area (sqft)</Label>
              <Input type="number" value={form.areaSqft} onChange={(e) => upd("areaSqft", e.target.value)} />
            </div>
            <div>
              <Label>City *</Label>
              <Select value={form.city} onValueChange={(v) => upd("city", v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {["Mumbai","Bangalore","Delhi","Gurgaon","Hyderabad","Pune","Chennai","Kolkata"].map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Locality *</Label>
              <Input required value={form.locality} onChange={(e) => upd("locality", e.target.value)} placeholder="e.g. Bandra West" />
            </div>
            <div className="md:col-span-2">
              <Label>Address</Label>
              <Input value={form.address} onChange={(e) => upd("address", e.target.value)} />
            </div>
            <div>
              <Label>Contact name</Label>
              <Input value={form.postedByName} onChange={(e) => upd("postedByName", e.target.value)} placeholder="Your name" />
            </div>
            <div>
              <Label>Contact phone</Label>
              <Input value={form.postedByPhone} onChange={(e) => upd("postedByPhone", e.target.value)} placeholder="+91 XXXXX XXXXX" />
            </div>
            <div className="md:col-span-2">
              <Label>Image URLs</Label>
              <div className="flex gap-2">
                <Input value={imgInput} onChange={(e) => setImgInput(e.target.value)} placeholder="https://..." />
                <Button type="button" variant="outline" onClick={addImage}>Add</Button>
              </div>
              {form.images.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {form.images.map((u, i) => (
                    <div key={i} className="flex items-center gap-1 text-xs bg-gray-100 rounded px-2 py-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" /> image {i + 1}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="md:col-span-2">
              <Label>360° panorama URL (optional)</Label>
              <Input value={form.panoramaUrl} onChange={(e) => upd("panoramaUrl", e.target.value)} placeholder="https://.../pano.jpg" />
            </div>
          </div>

          <Button type="submit" disabled={submitting} className="w-full bg-[#006AFF] hover:bg-[#0055cc] text-white h-12 text-base font-semibold">
            {submitting ? "Posting..." : "Post listing"}
          </Button>
        </form>
      </div>
      <Footer />
    </div>
  );
}
