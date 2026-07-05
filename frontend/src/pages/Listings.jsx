import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PropertyCard from "../components/PropertyCard";
import SearchBar from "../components/SearchBar";
import { api } from "../lib/api";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Slider } from "../components/ui/slider";
import { Filter, X } from "lucide-react";
import { Button } from "../components/ui/button";

export default function Listings() {
  const [params, setParams] = useSearchParams();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const filters = useMemo(() => ({
    city: params.get("city") || "",
    listingType: params.get("listingType") || "",
    propertyType: params.get("propertyType") || "",
    bhk: params.get("bhk") || "",
    q: params.get("q") || "",
  }), [params]);

  const [priceRange, setPriceRange] = useState([0, 200000000]);

  const updateParam = (k, v) => {
    const p = new URLSearchParams(params);
    if (!v || v === "any") p.delete(k); else p.set(k, v);
    setParams(p);
  };

  useEffect(() => {
    setLoading(true);
    const q = {};
    Object.entries(filters).forEach(([k, v]) => { if (v) q[k] = v; });
    if (priceRange[0] > 0) q.priceMin = priceRange[0];
    if (priceRange[1] < 200000000) q.priceMax = priceRange[1];
    api.get("/properties", { params: q })
      .then((r) => setItems(r.data))
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, [filters, priceRange]);

  const clear = () => setParams(new URLSearchParams());

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <div className="border-b border-gray-200 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <SearchBar />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">
        {/* FILTERS */}
        <aside className="bg-white border border-gray-200 rounded-xl p-5 h-fit sticky top-20">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-900 flex items-center gap-2"><Filter className="w-4 h-4" /> Filters</h3>
            <button onClick={clear} className="text-xs text-[#006AFF] hover:underline flex items-center gap-1"><X className="w-3 h-3" /> Clear</button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-gray-700 mb-1 block">Listing type</label>
              <Select value={filters.listingType || "any"} onValueChange={(v) => updateParam("listingType", v)}>
                <SelectTrigger><SelectValue placeholder="Any" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">Any</SelectItem>
                  <SelectItem value="sale">For Sale</SelectItem>
                  <SelectItem value="rent">For Rent</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-700 mb-1 block">City</label>
              <Select value={filters.city || "any"} onValueChange={(v) => updateParam("city", v)}>
                <SelectTrigger><SelectValue placeholder="Any" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">Any</SelectItem>
                  {["Mumbai","Bangalore","Delhi","Gurgaon","Hyderabad","Pune"].map(c => (
                    <SelectItem key={c} value={c}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-700 mb-1 block">Property type</label>
              <Select value={filters.propertyType || "any"} onValueChange={(v) => updateParam("propertyType", v)}>
                <SelectTrigger><SelectValue placeholder="Any" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">Any</SelectItem>
                  <SelectItem value="apartment">Apartment</SelectItem>
                  <SelectItem value="villa">Villa</SelectItem>
                  <SelectItem value="independent">Independent</SelectItem>
                  <SelectItem value="plot">Plot</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-700 mb-1 block">BHK</label>
              <Select value={filters.bhk || "any"} onValueChange={(v) => updateParam("bhk", v)}>
                <SelectTrigger><SelectValue placeholder="Any" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">Any</SelectItem>
                  {[1,2,3,4,5].map(n => <SelectItem key={n} value={String(n)}>{n} BHK</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-700 mb-2 block">
                Price range: ₹{(priceRange[0]/100000).toFixed(1)}L - ₹{(priceRange[1]/100000).toFixed(1)}L
              </label>
              <Slider
                min={0} max={200000000} step={100000}
                value={priceRange}
                onValueChange={setPriceRange}
              />
            </div>
          </div>
        </aside>

        {/* RESULTS */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {filters.city ? `Homes in ${filters.city}` : "All properties"}
              </h1>
              <p className="text-sm text-gray-600">{loading ? "Loading..." : `${items.length} results· real-estate marketplace by residin.in`}</p>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="aspect-[4/3] bg-gray-100 rounded-xl animate-pulse" />
              ))}
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-20 bg-gray-50 rounded-xl">
              <p className="text-gray-600">No properties match your filters.</p>
              <Button className="mt-4 bg-[#006AFF] hover:bg-[#0055cc] text-white" onClick={clear}>Clear filters</Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {items.map((p) => <PropertyCard key={p.id} property={p} />)}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
