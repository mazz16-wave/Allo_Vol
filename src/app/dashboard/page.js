"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addNeed, updateNeedStatus } from "@/store/needsSlice";
import { addVolunteer, assignVolunteer } from "@/store/volunteersSlice";
import toast from "react-hot-toast";
import { DragDropContext } from "@hello-pangea/dnd";

// Dashboard Components
import NeedsPanel from "@/features/needs/NeedsPanel";
import VolunteersPanel from "@/features/volunteers/VolunteersPanel";
import AnalyticsPanel from "@/features/analytics/AnalyticsPanel";
import InsightsPanel from "@/features/insights/InsightsPanel";

export default function DashboardOverview() {
  const dispatch = useDispatch();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Simulation Logic
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        const categories = ["Food", "Medical", "Water", "Education", "Care", "Shelter"];
        const severities = ["low", "medium", "high", "critical"];
        
        const newNeed = {
          id: `n-${Date.now()}`,
          title: `Emergency ${categories[Math.floor(Math.random() * categories.length)]} Request`,
          category: categories[Math.floor(Math.random() * categories.length)],
          location: { lat: 34.03 + Math.random() * 0.05, lng: -118.27 + Math.random() * 0.05 },
          severity: severities[Math.floor(Math.random() * severities.length)],
          peopleAffected: Math.floor(Math.random() * 100) + 1,
          status: "pending",
          description: "A new automated request has been identified.",
        };
        
        dispatch(addNeed(newNeed));
        toast.error(`New ${newNeed.severity} priority need detected!`, { icon: '🚨' });
      }
    }, 15000);

    return () => clearInterval(interval);
  }, [dispatch]);

  const onDragEnd = (result) => {
    const { source, destination, draggableId } = result;

    if (!destination) return;

    // source is always volunteers list
    // destination is a specific need dropzone
    if (source.droppableId === "volunteers-list" && destination.droppableId.startsWith("need-")) {
      const needId = destination.droppableId.replace("need-", "");
      const volunteerId = draggableId;
      
      dispatch(assignVolunteer({ volunteerId, needId }));
      dispatch(updateNeedStatus({ id: needId, status: "in-progress" }));
      
      toast.success("Volunteer matched successfully!", { icon: "🤝" });
    }
  };

  if (!isMounted) return null;

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 h-full min-h-[800px]">
        {/* Left Column: Needs List */}
        <div className="xl:col-span-1 h-[calc(100vh-8rem)] overflow-hidden flex flex-col">
          <NeedsPanel />
        </div>

        {/* Middle Column: Analytics & Quick Insights */}
        <div className="xl:col-span-1 h-[calc(100vh-8rem)] overflow-auto flex flex-col gap-6">
          <AnalyticsPanel />
          <InsightsPanel />
        </div>

        {/* Right Column: Volunteers & Matching */}
        <div className="xl:col-span-1 h-[calc(100vh-8rem)] overflow-hidden flex flex-col">
          <VolunteersPanel />
        </div>
      </div>
    </DragDropContext>
  );
}
