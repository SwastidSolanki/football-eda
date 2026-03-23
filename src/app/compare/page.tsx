"use client";

import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const MOCK_PLAYERS = {
  haaland: { name: "Erling Haaland", goals: 27, assists: 5, rating: 8.1, pace: 89, shooting: 94, physical: 88, passing: 65, dribbling: 78, defense: 45 },
  mbappe: { name: "Kylian Mbappé", goals: 25, assists: 6, rating: 8.3, pace: 97, shooting: 90, physical: 76, passing: 80, dribbling: 92, defense: 36 },
  bellingham: { name: "Jude Bellingham", goals: 18, assists: 10, rating: 8.5, pace: 82, shooting: 84, physical: 82, passing: 86, dribbling: 88, defense: 78 },
  kane: { name: "Harry Kane", goals: 30, assists: 8, rating: 8.4, pace: 68, shooting: 93, physical: 83, passing: 84, dribbling: 82, defense: 49 },
};

export default function ComparePage() {
  const [player1, setPlayer1] = useState<keyof typeof MOCK_PLAYERS>("haaland");
  const [player2, setPlayer2] = useState<keyof typeof MOCK_PLAYERS>("mbappe");

  const p1 = MOCK_PLAYERS[player1];
  const p2 = MOCK_PLAYERS[player2];

  const data = [
    { subject: 'Pace', A: p1.pace, B: p2.pace, fullMark: 100 },
    { subject: 'Shooting', A: p1.shooting, B: p2.shooting, fullMark: 100 },
    { subject: 'Passing', A: p1.passing, B: p2.passing, fullMark: 100 },
    { subject: 'Dribbling', A: p1.dribbling, B: p2.dribbling, fullMark: 100 },
    { subject: 'Defending', A: p1.defense, B: p2.defense, fullMark: 100 },
    { subject: 'Physical', A: p1.physical, B: p2.physical, fullMark: 100 },
  ];

  const options = Object.entries(MOCK_PLAYERS).map(([key, val]) => ({ value: key, label: val.name }));

  return (
    <div className="flex flex-col pb-12 w-full min-h-screen">
      <Navbar />
      <div className="container mx-auto px-4 lg:px-8 space-y-8 mt-12 w-full flex-1 flex flex-col relative z-20">
        <div className="flex flex-col gap-2 max-w-3xl">
          <h1 className="text-4xl font-semibold tracking-tight">Player Comparison</h1>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Compare tactical attributes and performance metrics instantly in a unified radar view.
          </p>
        </div>

        <div className="flex flex-wrap gap-6 items-center bg-black/30 p-4 pt-5 pb-5 rounded-xl border border-border/50 backdrop-blur-md shadow-md">
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-muted-foreground uppercase tracking-widest text-white">P1</span>
            <select 
              className="bg-background/80 border border-border rounded-lg px-4 py-2 text-sm font-medium outline-none focus:ring-1 focus:ring-foreground cursor-pointer"
              value={player1} 
              onChange={e => setPlayer1(e.target.value as any)}
            >
              {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
          
          <div className="text-muted-foreground font-medium text-sm px-2">vs</div>
          
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-muted-foreground uppercase tracking-widest text-[#A1A1AA]">P2</span>
            <select 
              className="bg-background/80 border border-border rounded-lg px-4 py-2 text-sm font-medium outline-none focus:ring-1 focus:ring-foreground cursor-pointer"
              value={player2} 
              onChange={e => setPlayer2(e.target.value as any)}
            >
              {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
        </div>

        <Card className="flex-1 min-h-[500px] border-border/50 bg-black/40 shadow-none">
          <CardContent className="h-full p-6 pt-12 items-center justify-center flex flex-col w-full relative z-30">
            <ResponsiveContainer width="100%" height="100%" minHeight={450} className="max-w-3xl">
              <RadarChart cx="50%" cy="50%" outerRadius="65%" data={data}>
                <PolarGrid stroke="#27272A" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: "#A1A1AA", fontSize: 13, fontWeight: 500 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0A0A0A', borderColor: '#27272A', borderRadius: '0.5rem', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)' }}
                  itemStyle={{ color: '#FAFAFA' }}
                />
                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                <Radar name={p1.name} dataKey="A" stroke="#FAFAFA" fill="#FAFAFA" fillOpacity={0.4} />
                <Radar name={p2.name} dataKey="B" stroke="#52525B" fill="#52525B" fillOpacity={0.5} />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
