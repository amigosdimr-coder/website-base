import React from "react";
import { Link } from "react-router-dom";
import { Heart, Camera, MapPin, Maximize2, Lock } from "lucide-react";
import { formatPrice } from "../lib/api";
import { Badge } from "./ui/badge";

const STORAGE_KEY = "residin_revealed_props";
function isRevealed(id) {
  try {
    const set = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return set.includes(id);
  } catch { return false; }
}

export default function PropertyCard({ property, compact = false }) {
  const img = property.images?.[0] || "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800";
  const revealed = isRevealed(property.id);
  return (
    <Link to={`/property/${property.slug || property.id}`} className="block property-card rounded-xl overflow-hidden bg-white border border-gray-200">
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        <img src={img} alt={property.title} className="w-full h-full object-cover" loading="lazy" />
        <div className="absolute top-3 left-3 flex gap-2">
          {property.listingType === "rent" ? (
            <Badge className="bg-emerald-600 hover:bg-emerald-600 text-white border-0">For Rent</Badge>
          ) : (
            <Badge className="bg-[#006AFF] hover:bg-[#006AFF] text-white border-0">For Sale</Badge>
          )}
          {property.panoramaUrl && (
            <Badge className="bg-white/95 hover:bg-white text-gray-800 border-0">360°</Badge>
          )}
        </div>
        <button className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 hover:bg-white flex items-center justify-center zbtn" onClick={(e) => { e.preventDefault(); }}>
          <Heart className="w-4 h-4 text-gray-700" />
        </button>
        <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-black/60 text-white text-xs px-2 py-1 rounded">
          <Camera className="w-3 h-3" /> {property.images?.length || 1}
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-baseline justify-between gap-2">
          <div className="text-xl font-bold text-gray-900 flex items-center gap-1">
            {revealed ? formatPrice(property.price, property.listingType) : (
              <><Lock className="w-3.5 h-3.5 text-[#006AFF]" /> <span className="text-base">Price on request</span></>
            )}
          </div>
          <div className="text-xs text-gray-500">{property.propertyType}</div>
        </div>
        <div className="mt-1 flex items-center gap-3 text-sm text-gray-700">
          <span><b>{property.bhk}</b> bhk</span>
          <span className="text-gray-300">|</span>
          <span><b>{property.bathrooms}</b> ba</span>
          <span className="text-gray-300">|</span>
          <span className="flex items-center gap-1"><Maximize2 className="w-3 h-3" /> {property.areaSqft} sqft</span>
        </div>
        {!compact && (
          <div className="mt-2 text-sm text-gray-600 line-clamp-1">{property.title}</div>
        )}
        <div className="mt-1 flex items-center gap-1 text-xs text-gray-500">
          <MapPin className="w-3 h-3" /> {property.locality}, {property.city}
        </div>
      </div>
    </Link>
  );
}
