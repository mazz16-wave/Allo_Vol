"use client";

import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { MapPin, Users } from "lucide-react";

// Fix for default Leaflet markers in Next.js
const customIcon = (color) => new L.Icon({
  iconUrl: `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-${color}.png`,
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const getMarkerColor = (severity) => {
  if (severity === 'critical') return 'red';
  if (severity === 'high') return 'orange';
  if (severity === 'medium') return 'yellow';
  return 'green';
};

export default function MapPanel() {
  const needs = useSelector((state) => state.needs.items);
  const volunteers = useSelector((state) => state.volunteers.items);
  
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="w-full h-[600px] bg-summer-100 animate-pulse rounded-xl"></div>;
  }

  // Center of LA based on mock data
  const center = [34.0522, -118.2437];

  return (
    <Card className="p-0 overflow-hidden h-[calc(100vh-8rem)] w-full relative z-0">
      <MapContainer 
        center={center} 
        zoom={13} 
        style={{ height: '100%', width: '100%' }}
        className="z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />

        {needs.map((need) => (
          <Marker 
            key={need.id} 
            position={[need.location.lat, need.location.lng]}
            icon={customIcon(getMarkerColor(need.severity))}
          >
            <Popup className="rounded-xl">
              <div className="p-1 min-w-[200px]">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-summer-900">{need.title}</h3>
                  <Badge severity={need.severity} className="text-[10px]">
                    {need.severity}
                  </Badge>
                </div>
                <p className="text-sm text-summer-700 mb-2">{need.description}</p>
                <div className="flex items-center text-xs text-summer-600 gap-2 mb-2">
                  <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {need.peopleAffected}</span>
                  <span className="bg-summer-100 px-1.5 rounded text-[10px]">{need.category}</span>
                </div>
                {need.status === 'in-progress' && (
                  <div className="mt-2 text-xs font-semibold text-green-600 bg-green-50 p-1 rounded text-center">
                    Volunteer Assigned ✓
                  </div>
                )}
              </div>
            </Popup>
          </Marker>
        ))}

        {volunteers.map((vol) => (
          <Marker 
            key={vol.id} 
            position={[vol.location.lat, vol.location.lng]}
            icon={customIcon('blue')}
          >
            <Popup>
              <div className="p-1">
                <h3 className="font-bold text-blue-900">{vol.name}</h3>
                <div className="text-xs text-blue-700 mt-1">
                  Skills: {vol.skills.join(', ')}
                </div>
                <div className="text-xs text-blue-700 mt-1 font-medium">
                  Status: {vol.assignedNeedId ? 'Assigned' : 'Available'}
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
      
      {/* Map Legend Overlay */}
      <div className="absolute bottom-6 right-6 z-[1000] bg-white/90 backdrop-blur-md p-3 rounded-xl shadow-lg border border-summer-200">
        <h4 className="text-xs font-bold text-summer-900 mb-2">Legend</h4>
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs text-summer-800">
            <span className="w-3 h-3 rounded-full bg-red-500"></span> Critical Need
          </div>
          <div className="flex items-center gap-2 text-xs text-summer-800">
            <span className="w-3 h-3 rounded-full bg-orange-500"></span> High Need
          </div>
          <div className="flex items-center gap-2 text-xs text-summer-800">
            <span className="w-3 h-3 rounded-full bg-yellow-500"></span> Medium Need
          </div>
          <div className="flex items-center gap-2 text-xs text-summer-800">
            <span className="w-3 h-3 rounded-full bg-blue-500"></span> Volunteer
          </div>
        </div>
      </div>
    </Card>
  );
}
