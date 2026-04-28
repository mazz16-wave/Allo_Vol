"use client";

import { useSelector } from "react-redux";
import { Droppable, Draggable } from "@hello-pangea/dnd";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { motion } from "framer-motion";

export default function VolunteersPanel() {
  const volunteers = useSelector((state) => state.volunteers.items);
  const unassignedVolunteers = volunteers.filter(v => !v.assignedNeedId);

  return (
    <Card className="flex flex-col h-full bg-white/60 dark:bg-black/20">
      <CardHeader className="shrink-0">
        <CardTitle className="flex justify-between items-center text-summer-900 dark:text-summer-100">
          <span>Available Volunteers</span>
          <Badge className="bg-summer-100 text-summer-700">{unassignedVolunteers.length}</Badge>
        </CardTitle>
      </CardHeader>
      
      <Droppable droppableId="volunteers-list" isDropDisabled={true}>
        {(provided) => (
          <CardContent 
            className="flex-1 overflow-y-auto pr-2 space-y-3 pb-4"
            ref={provided.innerRef}
            {...provided.droppableProps}
          >
            {unassignedVolunteers.map((vol, index) => (
              <Draggable key={vol.id} draggableId={vol.id} index={index}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    className={`p-3 rounded-xl border bg-white shadow-sm flex items-center gap-3 transition-shadow ${
                      snapshot.isDragging ? 'shadow-lg border-summer-400 rotate-2' : 'border-summer-200'
                    }`}
                    style={provided.draggableProps.style}
                  >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-summer-400 to-summer-600 flex items-center justify-center text-white font-bold shrink-0">
                      {vol.name.charAt(0)}
                    </div>
                    
                    <div className="flex-1 overflow-hidden">
                      <h4 className="font-semibold text-sm text-summer-900 truncate">{vol.name}</h4>
                      <div className="flex gap-1 flex-wrap mt-1">
                        {vol.skills.map((skill, idx) => (
                          <span key={idx} className="text-[10px] px-1.5 py-0.5 rounded-full bg-summer-100 text-summer-700 border border-summer-200 whitespace-nowrap">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
            
            {unassignedVolunteers.length === 0 && (
              <div className="h-full flex items-center justify-center text-summer-500 text-sm">
                No available volunteers.
              </div>
            )}
          </CardContent>
        )}
      </Droppable>
    </Card>
  );
}
