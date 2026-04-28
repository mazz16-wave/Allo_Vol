"use client";

import { useSelector } from "react-redux";
import { Droppable } from "@hello-pangea/dnd";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { motion } from "framer-motion";
import { AlertTriangle, MapPin, Users } from "lucide-react";

export default function NeedsPanel() {
  const needs = useSelector((state) => state.needs.items);

  const getSeverityBadge = (severity) => {
    if (severity === 'critical') return <Badge severity="critical">Critical</Badge>;
    if (severity === 'high') return <Badge severity="high">High</Badge>;
    if (severity === 'medium') return <Badge severity="medium">Medium</Badge>;
    return <Badge severity="low">Low</Badge>;
  };

  return (
    <Card className="flex flex-col h-full bg-white/60 dark:bg-black/20">
      <CardHeader className="shrink-0">
        <CardTitle className="flex justify-between items-center text-summer-900 dark:text-summer-100">
          <span>Active Needs</span>
          <Badge className="bg-summer-100 text-summer-700">{needs.length}</Badge>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="flex-1 overflow-y-auto pr-2 space-y-4 pb-4">
        {needs.map((need, idx) => (
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.05 }}
            key={need.id} 
            className={`p-4 rounded-xl border ${need.status === 'in-progress' ? 'border-green-400 bg-green-50/50' : 'border-summer-200 bg-white/80'} shadow-sm relative group`}
          >
            <div className="flex justify-between items-start mb-2">
              <h4 className="font-semibold text-summer-900 dark:text-summer-50 pr-2">{need.title}</h4>
              {getSeverityBadge(need.severity)}
            </div>
            
            <div className="flex items-center text-sm text-summer-600 dark:text-summer-400 mb-3 gap-4">
              <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> Downtown</span>
              <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {need.peopleAffected}</span>
            </div>

            {/* Dropzone for this need */}
            <Droppable droppableId={`need-${need.id}`}>
              {(provided, snapshot) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className={`min-h-[48px] rounded-lg border-2 border-dashed flex items-center justify-center transition-colors ${
                    snapshot.isDraggingOver 
                      ? 'border-summer-500 bg-summer-100/50' 
                      : need.status === 'in-progress' 
                        ? 'border-green-300 bg-green-100/50 text-green-700' 
                        : 'border-summer-200 bg-summer-50/50 text-summer-500'
                  }`}
                >
                  {need.status === 'in-progress' ? (
                    <span className="text-sm font-medium">Volunteer Assigned ✓</span>
                  ) : (
                    <span className="text-xs font-medium">Drop volunteer here</span>
                  )}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </motion.div>
        ))}
      </CardContent>
    </Card>
  );
}
