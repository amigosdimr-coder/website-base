import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import Navbar from "../components/Navbar";
import { api, formatPrice } from "../lib/api";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Badge } from "../components/ui/badge";
import { BedDouble, Bath, Maximize2, MapPin } from "lucide-react";

// Custom price-tag marker icon
const makePriceIcon = (label, forRent) => L.divIcon({
  className: "",
  html: `<div style="background:${forRent ? '#059669' : '#006AFF'};color:white;padding:6px 10px;border-radius:16px;font-weight:700;font-size:12px;box-shadow:0 4px 10px rgba(0,0,0,.25);white-space:nowrap;border:2px solid white">${label}</div>`,
  iconSize: [70, 30],
  iconAnchor: [35, 30],
});

const CITY_CENTER = {
  Mumbai: [19.076, 72.8777],
  Bangalore: [12.9716, 77.5946],
  Delhi: [28.6139, 77.2090],
  Gurgaon: [28.4595, 77.0266],
  Hyderabad: [17.385, 78.4867],
  Pune: [18.5204, 73.8567],
};

export default function MapView() {
  const [params, setParams] = useSearchParams();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const filters = useMemo(() => ({
    city: params.get("city") || "",
    listingType: params.get("listingType") || "",
    propertyType: params.get("propertyType") || "",
  }), [params]);

  const updateParam = (k, v) => {
    const p = new URLSearchParams(params);
    if (!v || v === "any") p.delete(k); else p.set(k, v);
    setParams(p);
  };

  useEffect(() => {
    setLoading(true);
    const q = {};
    Object.entries(filters).forEach(([k, v]) => { if (v) q[k] = v; });
    api.get("/properties", { params: q })
      .then((r) => setItems(r.data))
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, [filters]);

  const center = filters.city && CITY_CENTER[filters.city] ? CITY_CENTER[filters.city] : [20.5937, 78.9629];
  const zoom = filters.city ? 11 : 5;

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />

      <div className="border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center gap-3">
          <div className="font-bold text-gray-900 mr-2 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-[#006AFF]" /> Map view
          </div>
          <div className="flex gap-2">
            <div className="w-40">
              <Select value={filters.city || "any"} onValueChange={(v) => updateParam("city", v)}>
                <SelectTrigger><SelectValue placeholder="All cities" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">All cities</SelectItem>
                  {Object.keys(CITY_CENTER).map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="w-40">
              <Select value={filters.listingType || "any"} onValueChange={(v) => updateParam("listingType", v)}>
                <SelectTrigger><SelectValue placeholder="Buy or Rent" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">Buy & Rent</SelectItem>
                  <SelectItem value="sale">For Sale</SelectItem>
                  <SelectItem value="rent">For Rent</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="w-40">
              <Select value={filters.propertyType || "any"} onValueChange={(v) => updateParam("propertyType", v)}>
                <SelectTrigger><SelectValue placeholder="Type" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">Any type</SelectItem>
                  <SelectItem value="apartment">Apartment</SelectItem>
                  <SelectItem value="villa">Villa</SelectItem>
                  <SelectItem value="independent">Independent</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="text-sm text-gray-500 ml-auto">{loading ? "Loading..." : `${items.length} properties on map`}</div>
        </div>
      </div>

      <div style={{ height: "calc(100vh - 128px)", width: "100%" }}>
        <MapContainer center={center} zoom={zoom} scrollWheelZoom style={{ width: "100%", height: "100%" }} key={`${center[0]}-${center[1]}-${zoom}`}>
          <TileLayer
            attribution='&copy; OpenStreetMap contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {items.filter(p => p.lat && p.lng).map((p) => (
            <Marker key={p.id} position={[p.lat, p.lng]} icon={makePriceIcon(formatPrice(p.price, p.listingType), p.listingType === "rent")}>
              <Popup minWidth={260} maxWidth={280}>
                <Link to={`/property/${p.slug || p.id}`} className="block">
                  <div className="rounded-lg overflow-hidden">
                    <img src={p.images?.[0]} alt={p.title} className="w-full h-32 object-cover" />
                    <div className="pt-2">
                      <div className="flex items-center gap-1 mb-1">
                        {p.listingType === "rent" ? (
                          <Badge className="bg-emerald-600 text-white border-0 text-[10px]">For Rent</Badge>
                        ) : (
                          <Badge className="bg-[#006AFF] text-white border-0 text-[10px]">For Sale</Badge>
                        )}
                        {p.panoramaUrl && <Badge className="bg-gray-900 text-white border-0 text-[10px]">360°</Badge>}
                      </div>
                      <div className="font-bold text-base text-gray-900">{formatPrice(p.price, p.listingType)}</div>
                      <div className="text-xs font-semibold text-gray-800 line-clamp-1 mt-0.5">{p.title}</div>
                      <div className="flex items-center gap-2 text-[11px] text-gray-600 mt-1">
                        <span className="flex items-center gap-0.5"><BedDouble className="w-3 h-3" /> {p.bhk}</span>
                        <span className="flex items-center gap-0.5"><Bath className="w-3 h-3" /> {p.bathrooms}</span>
                        <span className="flex items-center gap-0.5"><Maximize2 className="w-3 h-3" /> {p.areaSqft}sqft</span>
                      </div>
                      <div className="text-[11px] text-gray-500 mt-0.5">{p.locality}, {p.city}</div>
                      <div className="mt-2 text-[11px] font-semibold text-[#006AFF]">View details →</div>
                    </div>
                  </div>
                </Link>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}
