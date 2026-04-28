"use client";

import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Lightbulb, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const simulatedInsights = [
  "High demand for 'Medical' volunteers in the Downtown area.",
  "Consider reallocating 'Food' resources from Westside to Eastside.",
  "Warning: 'Water' supplies are critically low in Sector 4.",
  "Volunteer matching efficiency has improved by 15% today.",
  "Weather alert: Incoming storm may increase 'Shelter' needs.",
  "Suggestion: Send bulk SMS to available volunteers for faster response."
];

export default function InsightsPanel() {
  const [currentInsight, setCurrentInsight] = useState(simulatedInsights[0]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => {
        const next = (prev + 1) % simulatedInsights.length;
        setCurrentInsight(simulatedInsights[next]);
        return next;
      });
    }, 8000); // Change insight every 8 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <Card className="flex flex-col h-1/2 bg-gradient-to-br from-summer-500/10 to-summer-600/20 border-summer-300 dark:border-summer-800">
      <CardHeader className="shrink-0 pb-2">
        <CardTitle className="text-summer-900 dark:text-summer-100 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-summer-500" />
          AI Insights
        </CardTitle>
      </CardHeader>
      
      <CardContent className="flex-1 flex items-center justify-center relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="flex gap-3 items-start bg-white/80 dark:bg-black/40 p-4 rounded-xl border border-summer-200/50 shadow-sm w-full"
          >
            <Lightbulb className="w-6 h-6 text-yellow-500 shrink-0 mt-0.5" />
            <p className="text-sm font-medium text-summer-800 dark:text-summer-200 leading-relaxed">
              {currentInsight}
            </p>
          </motion.div>
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}
