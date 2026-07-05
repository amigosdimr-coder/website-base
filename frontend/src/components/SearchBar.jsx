import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, MapPin } from "lucide-react";
import { Button } from "./ui/button";
import { Tabs, TabsList, TabsTrigger } from "./ui/tabs";

export default function SearchBar({ compact = false }) {
  const navigate = useNavigate();
  const [tab, setTab] = useState("sale");
  const [q, setQ] = useState("");

  const submit = (e) => {
    e?.preventDefault();
    if (tab === "sell") {
      navigate("/post");
      return;
    }
    const params = new URLSearchParams();
    params.set("listingType", tab);
    if (q) params.set("q", q);
    navigate(`/search?${params.toString()}`);
  };

  const handleTabChange = (v) => {
    setTab(v);
    if (v === "sell") navigate("/post");
  };

  return (
    <div className={compact ? "w-full max-w-2xl" : "w-full max-w-3xl mx-auto"}>
      <Tabs value={tab} onValueChange={handleTabChange} className="mb-3">
        <TabsList className="bg-transparent p-0 h-auto gap-2">
          {[{v:"sale",l:"Buy"},{v:"rent",l:"Rent"},{v:"sell",l:"Sell"}].map(t => (
            <TabsTrigger
              key={t.v}
              value={t.v}
              className="data-[state=active]:bg-white data-[state=active]:text-[#006AFF] data-[state=active]:shadow-sm bg-white/70 text-gray-700 rounded-md px-4 py-2 text-sm font-semibold"
            >
              {t.l}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <form onSubmit={submit} className="flex items-center bg-white rounded-lg overflow-hidden hero-search-shadow border-2 border-white">
        <div className="pl-4 pr-2 text-gray-400">
          <MapPin className="w-5 h-5" />
        </div>
        <input
          type="text"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={tab === "sell" ? "Sell your home on residin.in \u2014 click Search to post" : "Search by city, locality, project or landmark"}
          className="flex-1 py-4 px-2 text-base outline-none text-gray-900 placeholder:text-gray-400"
          disabled={tab === "sell"}
        />
        <Button type="submit" className="m-1.5 bg-[#006AFF] hover:bg-[#0055cc] text-white h-11 px-5 zbtn">
          <Search className="w-4 h-4 mr-1" /> {tab === "sell" ? "Post listing" : "Search"}
        </Button>
      </form>
    </div>
  );
}
