import { fetchFootballApi } from "@/lib/api-football";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Navbar } from "@/components/navbar";
import Image from "next/image";

export default async function Dashboard() {
  const data = await fetchFootballApi("/players/topscorers", { season: "2023", league: "39" });
  const players = data.response;

  return (
    <div className="flex flex-col pb-12 w-full">
      <Navbar />
      <div className="container mx-auto px-4 lg:px-8 space-y-8 mt-12 w-full">
        <div className="flex flex-col gap-2 max-w-3xl">
          <h1 className="text-4xl font-semibold tracking-tight">Player Dashboard</h1>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Real-time performance metrics and key stats from the world's top leagues. Explore player contributions, match ratings, and overall impact.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
          {players?.map((item: any, i: number) => {
            const player = item.player;
            const stats = item.statistics[0];
            return (
              <Card key={i} className="group hover:border-foreground/30 transition-colors duration-300">
                <CardHeader className="flex flex-row items-center gap-4 pb-4">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden border border-border bg-black/50 shrink-0">
                    <Image src={player.photo} alt={player.name} fill className="object-cover" />
                  </div>
                  <div className="flex flex-col">
                    <CardTitle className="text-xl">{player.name}</CardTitle>
                    <CardDescription className="text-sm mt-1">{stats.team.name} • Age {player.age}</CardDescription>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 divide-x divide-border border border-border rounded-lg overflow-hidden bg-black/40">
                    <div className="flex flex-col items-center justify-center py-4 px-2">
                      <span className="text-2xl font-bold">{stats.goals.total || 0}</span>
                      <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold mt-1">Goals</span>
                    </div>
                    <div className="flex flex-col items-center justify-center py-4 px-2">
                      <span className="text-2xl font-bold">{stats.assists.total || 0}</span>
                      <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold mt-1">Assists</span>
                    </div>
                    <div className="flex flex-col items-center justify-center py-4 px-2 bg-foreground/5 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-transparent to-foreground/5" />
                      <span className="text-2xl font-bold text-foreground relative z-10">{stats.games.rating ? Number(stats.games.rating).toFixed(1) : "N/A"}</span>
                      <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold mt-1 relative z-10">Rating</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  );
}
