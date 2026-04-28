"use client";

import { useSelector } from "react-redux";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

export default function AnalyticsPanel() {
  const needs = useSelector((state) => state.needs.items);

  // Prepare data for Pie Chart (Status)
  const pendingCount = needs.filter(n => n.status === "pending").length;
  const inProgressCount = needs.filter(n => n.status === "in-progress").length;
  
  const statusData = [
    { name: "Pending", value: pendingCount, color: "#fa7b15" },
    { name: "Assigned", value: inProgressCount, color: "#10b981" },
  ];

  // Prepare data for Bar Chart (Categories)
  const categoryCount = needs.reduce((acc, need) => {
    acc[need.category] = (acc[need.category] || 0) + 1;
    return acc;
  }, {});

  const categoryData = Object.keys(categoryCount).map(key => ({
    name: key,
    count: categoryCount[key]
  }));

  return (
    <Card className="flex flex-col h-1/2 bg-white/60 dark:bg-black/20">
      <CardHeader className="shrink-0 pb-2">
        <CardTitle className="text-summer-900 dark:text-summer-100">Impact Analytics</CardTitle>
      </CardHeader>
      
      <CardContent className="flex-1 flex flex-col gap-4 overflow-y-auto">
        
        {/* Status Breakdown */}
        <div className="flex-1 min-h-[120px] bg-white/40 dark:bg-black/40 rounded-xl p-2 relative">
          <h4 className="text-xs font-semibold text-summer-700 absolute top-2 left-2 z-10">Resolution Status</h4>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={statusData}
                innerRadius={30}
                outerRadius={45}
                paddingAngle={5}
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                itemStyle={{ color: '#421406' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Needs by Category */}
        <div className="flex-1 min-h-[120px] bg-white/40 dark:bg-black/40 rounded-xl p-2 relative">
          <h4 className="text-xs font-semibold text-summer-700 absolute top-2 left-2 z-10">Needs by Category</h4>
          <ResponsiveContainer width="100%" height="100%" className="pt-6">
            <BarChart data={categoryData} margin={{ top: 0, right: 0, left: -25, bottom: 0 }}>
              <XAxis dataKey="name" tick={{fontSize: 10}} tickLine={false} axisLine={false} />
              <YAxis tick={{fontSize: 10}} tickLine={false} axisLine={false} />
              <Tooltip 
                cursor={{fill: 'rgba(250, 123, 21, 0.1)'}}
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Bar dataKey="count" fill="#ffbd82" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </CardContent>
    </Card>
  );
}
