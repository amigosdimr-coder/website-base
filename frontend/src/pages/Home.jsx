import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SearchBar from "../components/SearchBar";
import PropertyCard from "../components/PropertyCard";
import { api, CITIES } from "../lib/api";
import { Link } from "react-router-dom";
import { Film, PlayCircle, ArrowRight, Home as HomeIcon, Building, TreePine, Building2, Map as MapIcon } from "lucide-react";
import { Button } from "../components/ui/button";
import ReviewsSection from "../components/ReviewsSection";

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [reels, setReels] = useState([]);

  useEffect(() => {
    api.get("/properties", { params: { featured: true, limit: 8 } }).then((r) => setFeatured(r.data)).catch(() => {});
    api.get("/reels", { params: { limit: 6 } }).then((r) => setReels(r.data)).catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* HERO */}
      <section className="relative">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1594146032116-80033545b0b8?w=1920&q=80" alt="hero" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 pt-24 pb-32 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight">
            Homes that feel like home.
          </h1>
          <p className="mt-4 text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
            Buy, rent or sell across India's top cities — with verified listings, immersive 360° tours and property reels you'll actually enjoy watching.
          </p>
          <div className="mt-8">
            <SearchBar />
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm">
            <Link to="/reels" className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 zbtn backdrop-blur px-4 py-2 rounded-full border border-white/30">
              <Film className="w-4 h-4" /> Watch property reels
            </Link>
            <Link to="/map" className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 zbtn backdrop-blur px-4 py-2 rounded-full border border-white/30">
              <MapIcon className="w-4 h-4" /> Explore on map
            </Link>
            <Link to="/search" className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 zbtn backdrop-blur px-4 py-2 rounded-full border border-white/30">
              <PlayCircle className="w-4 h-4" /> 360&deg; flat tours
            </Link>
          </div>
        </div>
      </section>

      {/* PROPERTY TYPES */}
      <section className="max-w-7xl mx-auto px-6 -mt-12 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Apartments", icon: Building, param: "apartment" },
            { label: "Villas", icon: HomeIcon, param: "villa" },
            { label: "Independent", icon: Building2, param: "independent" },
            { label: "Plots", icon: TreePine, param: "plot" },
          ].map((t) => (
            <Link key={t.label} to={`/search?propertyType=${t.param}`} className="bg-white rounded-xl border border-gray-200 p-5 flex items-center gap-3 hover:border-[#006AFF] hover:shadow-md zbtn">
              <div className="w-12 h-12 rounded-lg bg-[#006AFF]/10 text-[#006AFF] flex items-center justify-center">
                <t.icon className="w-6 h-6" />
              </div>
              <div>
                <div className="font-semibold text-gray-900">{t.label}</div>
                <div className="text-xs text-gray-500">Explore listings</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED PROPERTIES */}
      <section className="max-w-7xl mx-auto px-6 pt-16">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Featured properties</h2>
            <p className="text-gray-600 mt-1">Handpicked homes across India&rsquo;s top cities</p>
          </div>
          <Link to="/search" className="text-[#006AFF] font-semibold text-sm inline-flex items-center gap-1 hover:underline">
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {featured.map((p) => <PropertyCard key={p.id} property={p} />)}
        </div>
      </section>

      {/* REELS TEASER */}
      <section className="max-w-7xl mx-auto px-6 pt-16">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 flex items-center gap-2">
              <Film className="w-7 h-7 text-[#006AFF]" /> Property reels
            </h2>
            <p className="text-gray-600 mt-1">Instagram-style video tours of your next home</p>
          </div>
          <Link to="/reels" className="text-[#006AFF] font-semibold text-sm inline-flex items-center gap-1 hover:underline">
            Watch all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-2">
          {reels.map((r) => (
            <Link to={`/reels/${r.id}`} key={r.id} className="flex-shrink-0 w-52 rounded-xl overflow-hidden relative property-card bg-gray-900">
              <div className="aspect-[9/16] relative">
                <img src={r.thumbnailUrl} alt={r.title} className="w-full h-full object-cover opacity-90" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                <div className="absolute top-3 left-3 bg-white/95 rounded-full px-2 py-0.5 text-[10px] font-bold text-gray-900">{r.price}</div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white/25 backdrop-blur border border-white/40 flex items-center justify-center">
                    <PlayCircle className="w-7 h-7 text-white" />
                  </div>
                </div>
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <div className="font-semibold text-sm line-clamp-1">{r.title}</div>
                  <div className="text-xs opacity-80">{r.city}</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CITIES */}
      <section className="max-w-7xl mx-auto px-6 pt-16">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Explore top cities</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {CITIES.map((c) => (
            <Link key={c.name} to={`/search?city=${c.name}`} className="relative aspect-square rounded-xl overflow-hidden property-card">
              <img src={c.image} alt={c.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-3 left-3 text-white font-bold text-lg">{c.name}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 pt-16">
        <div className="rounded-2xl bg-gradient-to-r from-[#006AFF] to-[#3d8bff] px-8 py-12 md:px-14 md:py-16 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold">List your property for free</h3>
            <p className="mt-2 text-white/90 max-w-xl">Post 360&deg; tours, upload reels and reach lakhs of verified buyers and tenants across India.</p>
          </div>
          <Link to="/post">
            <Button className="bg-white text-[#006AFF] hover:bg-gray-100 font-bold px-6 py-6 text-base zbtn">Post free listing</Button>
          </Link>
        </div>
      </section>

      <ReviewsSection />

      <Footer />
    </div>
  );
}
