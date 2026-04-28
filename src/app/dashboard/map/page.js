"use client";

import dynamic from "next/dynamic";

const MapPanel = dynamic(() => import("@/features/map/MapPanel"), {
  ssr: false,
  loading: () => <div className="w-full h-[600px] bg-summer-100 animate-pulse rounded-xl flex items-center justify-center text-summer-500 font-medium">Loading Live Map...</div>
});

export default function MapPage() {
  return (
    <div className="h-full flex flex-col gap-4">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-summer-950">Live Needs Map</h1>
          <p className="text-summer-700 text-sm mt-1">Real-time visualization of community issues and volunteer locations.</p>
        </div>
      </div>
      <MapPanel />
    </div>
  );
}
