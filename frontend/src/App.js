import { useEffect } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Listings from "./pages/Listings";
import PropertyDetail from "./pages/PropertyDetail";
import Reels from "./pages/Reels";
import PostProperty from "./pages/PostProperty";
import MapView from "./pages/MapView";
import ChatBot from "./components/ChatBot";
import { Toaster } from "./components/ui/toaster";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

function App() {
  useEffect(() => {
    // ensure seed exists on first load
    axios.post(`${BACKEND_URL}/api/seed`).catch(() => {});
  }, []);

  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Listings />} />
          <Route path="/property/:idOrSlug" element={<PropertyDetail />} />
          <Route path="/reels" element={<Reels />} />
          <Route path="/reels/:reelId" element={<Reels />} />
          <Route path="/post" element={<PostProperty />} />
          <Route path="/map" element={<MapView />} />
        </Routes>
      </BrowserRouter>
      <ChatBot />
      <Toaster />
    </div>
  );
}

export default App;
