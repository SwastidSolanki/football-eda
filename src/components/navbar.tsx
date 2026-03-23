import Link from "next/link";

export function Navbar() {
  return (
    <nav className="w-full border-b border-border/40 backdrop-blur-xl bg-background/50 sticky top-0 z-50">
      <div className="container mx-auto px-4 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="font-semibold text-lg hover:opacity-80 transition-opacity flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-foreground flex items-center justify-center">
            <div className="w-3 h-3 rounded-sm bg-background"></div>
          </div>
          Football<span className="text-muted-foreground">Pro</span>
        </Link>
        <div className="flex items-center gap-6 text-sm font-medium">
          <Link href="/" className="text-foreground/80 hover:text-foreground transition-colors">Dashboard</Link>
          <Link href="/leaderboard" className="text-foreground/80 hover:text-foreground transition-colors">Leaderboard</Link>
          <Link href="/compare" className="text-foreground/80 hover:text-foreground transition-colors">Compare</Link>
          <Link href="/graph-builder" className="text-foreground/80 hover:text-foreground transition-colors">Graph Builder</Link>
        </div>
      </div>
    </nav>
  )
}
