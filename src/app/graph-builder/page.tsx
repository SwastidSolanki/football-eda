"use client";

import { useState, useMemo } from "react";
import { Navbar } from "@/components/navbar";
import { Card, CardContent } from "@/components/ui/card";
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

const MOCK_PLAYERS = [
  { name: "Erling Haaland", goals: 27, assists: 5, rating: 8.1, minutes: 2450 },
  { name: "Kylian Mbappé", goals: 25, assists: 6, rating: 8.3, minutes: 2310 },
  { name: "Jude Bellingham", goals: 18, assists: 10, rating: 8.5, minutes: 2600 },
  { name: "Harry Kane", goals: 30, assists: 8, rating: 8.4, minutes: 2700 },
  { name: "Vinícius Júnior", goals: 15, assists: 9, rating: 8.0, minutes: 2100 },
  { name: "Phil Foden", goals: 14, assists: 7, rating: 7.9, minutes: 2400 },
  { name: "Cole Palmer", goals: 20, assists: 9, rating: 8.1, minutes: 2550 },
  { name: "Kevin De Bruyne", goals: 4, assists: 15, rating: 7.8, minutes: 1800 },
];

export default function GraphBuilderPage() {
  const [xAxis, setXAxis] = useState<keyof typeof MOCK_PLAYERS[0]>("minutes");
  const [yAxis, setYAxis] = useState<keyof typeof MOCK_PLAYERS[0]>("goals");

  const options = [
    { value: "goals", label: "Goals" },
    { value: "assists", label: "Assists" },
    { value: "rating", label: "Match Rating" },
    { value: "minutes", label: "Minutes Played" },
  ];

  const data = useMemo(() => {
    return MOCK_PLAYERS.map(p => ({
      name: p.name,
      x: p[xAxis],
      y: p[yAxis]
    }));
  }, [xAxis, yAxis]);

  return (
    <div className="flex flex-col pb-12 w-full min-h-screen">
      <Navbar />
      <div className="container mx-auto px-4 lg:px-8 space-y-8 mt-12 w-full flex-1 flex flex-col relative z-20">
        <div className="flex flex-col gap-2 max-w-3xl">
          <h1 className="text-4xl font-semibold tracking-tight">Graph Builder</h1>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Build custom scatter plots to visually compare player metrics across the top leagues.
          </p>
        </div>

        <div className="flex flex-wrap gap-6 items-center bg-black/30 p-4 pt-5 pb-5 rounded-xl border border-border/50 backdrop-blur-md shadow-md">
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-muted-foreground uppercase tracking-widest">X-Axis</span>
            <select 
              className="bg-background/80 border border-border rounded-lg px-4 py-2 text-sm font-medium outline-none focus:ring-1 focus:ring-foreground cursor-pointer"
              value={xAxis} 
              onChange={e => setXAxis(e.target.value as any)}
            >
              {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
          
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-muted-foreground uppercase tracking-widest">Y-Axis</span>
            <select 
              className="bg-background/80 border border-border rounded-lg px-4 py-2 text-sm font-medium outline-none focus:ring-1 focus:ring-foreground cursor-pointer"
              value={yAxis} 
              onChange={e => setYAxis(e.target.value as any)}
            >
              {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
        </div>

        <Card className="flex-1 min-h-[600px] border-border/50 bg-black/40 shadow-none">
          <CardContent className="h-full p-6 pl-0 pb-12 w-full relative z-30">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272A" vertical={false} />
                <XAxis 
                  dataKey="x" 
                  type="number" 
                  name={options.find(o => o.value === xAxis)?.label}
                  domain={['auto', 'auto']}
                  tick={{ fill: "#A1A1AA", fontSize: 12 }}
                  tickLine={false}
                  axisLine={false}
                  dy={10}
                />
                <YAxis 
                  dataKey="y" 
                  type="number" 
                  name={options.find(o => o.value === yAxis)?.label}
                  domain={['auto', 'auto']}
                  tick={{ fill: "#A1A1AA", fontSize: 12 }}
                  tickLine={false}
                  axisLine={false}
                  dx={-10}
                />
                <Tooltip 
                  cursor={{ strokeDasharray: '3 3', stroke: '#3F3F46' }}
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      const xAxisLabel = options.find(o => o.value === xAxis)?.label;
                      const yAxisLabel = options.find(o => o.value === yAxis)?.label;
                      
                      return (
                        <div className="bg-background/90 backdrop-blur-md border border-border rounded-xl p-4 shadow-xl flex flex-col gap-1 z-50 pointer-events-none">
                          <span className="font-semibold text-foreground text-sm">{data.name}</span>
                          <span className="text-xs font-medium text-muted-foreground mt-1">{xAxisLabel}: <span className="text-foreground">{data.x}</span></span>
                          <span className="text-xs font-medium text-muted-foreground">{yAxisLabel}: <span className="text-foreground">{data.y}</span></span>
                        </div>
                      )
                    }
                    return null;
                  }}
                />
                <Scatter data={data} fill="#EDEDED">
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill="#FAFAFA" className="hover:fill-muted-foreground transition-colors cursor-crosshair opacity-80 hover:opacity-100" />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
