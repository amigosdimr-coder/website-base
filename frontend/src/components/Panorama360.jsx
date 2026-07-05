import React from "react";

export default function Panorama360({ src, height = 480 }) {
  if (!src) return null;
  const url = `https://cdn.pannellum.org/2.5/pannellum.htm#panorama=${encodeURIComponent(src)}&autoLoad=true&autoRotate=-2`;
  return (
    <div className="rounded-xl overflow-hidden border border-gray-200 bg-black" style={{ height }}>
      <iframe
        title="360-tour"
        src={url}
        allow="fullscreen; accelerometer; gyroscope"
        allowFullScreen
        style={{ width: "100%", height: "100%", border: 0 }}
      />
    </div>
  );
}
