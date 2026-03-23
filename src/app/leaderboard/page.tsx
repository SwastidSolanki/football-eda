import { Navbar } from "@/components/navbar";
import { fetchFootballApi } from "@/lib/api-football";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

export default async function LeaderboardPage({ searchParams }: { searchParams: Promise<{ league?: string }> }) {
  const resolveParams = await searchParams;
  const league = resolveParams?.league || "39"; // default Premier League
  const data = await fetchFootballApi("/players/topscorers", { season: "2023", league });
  const players = data.response;

  return (
    <div className="flex flex-col pb-12 w-full">
      <Navbar />
      <div className="container mx-auto px-4 lg:px-8 space-y-8 mt-12 w-full">
        <div className="flex flex-col gap-2 max-w-3xl">
          <h1 className="text-4xl font-semibold tracking-tight">Global Leaderboard</h1>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Rankings based on goals, assists, and overall performance score across top leagues.
          </p>
        </div>

        <div className="flex gap-2 pb-4 overflow-x-auto no-scrollbar">
          {[{ id: "39", name: "Premier League" }, { id: "140", name: "La Liga" }, { id: "135", name: "Serie A" }, { id: "78", name: "Bundesliga" }, { id: "61", name: "Ligue 1" }].map(l => (
            <a key={l.id} href={`/leaderboard?league=${l.id}`} className={`px-4 py-2 rounded-full border text-sm font-medium transition-colors whitespace-nowrap ${league === l.id ? "bg-foreground text-background border-foreground" : "bg-black/20 backdrop-blur-md border-border hover:bg-white/10"}`}>
              {l.name}
            </a>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-[40px_1fr_80px_80px_80px] md:grid-cols-[60px_1fr_120px_120px_120px] gap-4 px-6 py-3 border-b border-border/50 text-xs font-semibold text-muted-foreground uppercase tracking-widest">
            <div className="text-center">#</div>
            <div>Player</div>
            <div className="text-right">Goals</div>
            <div className="text-right">Assists</div>
            <div className="text-right">Rating</div>
          </div>
          
          {players?.map((item: any, i: number) => {
             const player = item.player;
             const stats = item.statistics[0];
             return (
               <Card key={i} className="group hover:bg-white/[0.04] transition-colors border-border/50 bg-black/30 shadow-none">
                 <CardContent className="p-0">
                   <div className="grid grid-cols-[40px_1fr_80px_80px_80px] md:grid-cols-[60px_1fr_120px_120px_120px] gap-4 items-center px-6 py-4">
                     <div className="text-center font-bold text-muted-foreground group-hover:text-foreground transition-colors">{i + 1}</div>
                     <div className="flex items-center gap-4 min-w-0">
                       <div className="relative w-10 h-10 rounded-full overflow-hidden border border-border bg-black/50 shrink-0 hidden sm:block">
                         <Image src={player.photo} alt={player.name} fill className="object-cover" />
                       </div>
                       <div className="flex flex-col truncate">
                         <span className="font-semibold truncate">{player.name}</span>
                         <span className="text-xs text-muted-foreground truncate">{stats.team.name}</span>
                       </div>
                     </div>
                     <div className="text-right font-medium">{stats.goals.total || 0}</div>
                     <div className="text-right font-medium">{stats.assists.total || 0}</div>
                     <div className="text-right font-bold text-foreground">{stats.games.rating ? Number(stats.games.rating).toFixed(1) : "N/A"}</div>
                   </div>
                 </CardContent>
               </Card>
             );
          })}
        </div>
      </div>
    </div>
  )
}
