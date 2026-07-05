import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Home, Film, Search, Plus, Menu, X, Building2, Map as MapIcon } from "lucide-react";
import { Button } from "./ui/button";

function NavLinks({ vertical = false }) {
  return (
    <div className={vertical ? "flex flex-col gap-3" : "hidden md:flex items-center gap-6"}>
      <Link to="/search?listingType=sale" className="text-sm font-semibold text-gray-700 hover:text-[#006AFF] zbtn">Buy</Link>
      <Link to="/search?listingType=rent" className="text-sm font-semibold text-gray-700 hover:text-[#006AFF] zbtn">Rent</Link>
      <Link to="/reels" className="text-sm font-semibold text-gray-700 hover:text-[#006AFF] zbtn flex items-center gap-1">
        <Film className="w-4 h-4" /> Reels
      </Link>
      <Link to="/map" className="text-sm font-semibold text-gray-700 hover:text-[#006AFF] zbtn flex items-center gap-1">
        <MapIcon className="w-4 h-4" /> Map
      </Link>
      <Link to="/post" className="text-sm font-semibold text-gray-700 hover:text-[#006AFF] zbtn">Post Property</Link>
    </div>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-[#006AFF] flex items-center justify-center">
                <Building2 className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-xl font-bold text-gray-900 tracking-tight">residin<span className="text-[#006AFF]">.in</span></span>
            </Link>
            <NavLinks />
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost" className="text-sm font-semibold text-gray-700 hover:text-[#006AFF] zbtn" onClick={() => navigate("/search")}>
              <Search className="w-4 h-4 mr-1" /> Search
            </Button>
            <Button className="bg-[#006AFF] hover:bg-[#0055cc] text-white font-semibold zbtn" onClick={() => navigate("/post")}>
              <Plus className="w-4 h-4 mr-1" /> List Property
            </Button>
          </div>

          <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {open && (
          <div className="md:hidden pb-4">
            <NavLinks vertical />
          </div>
        )}
      </div>
    </header>
  );
}
