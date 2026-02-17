import { Link, useLocation } from "wouter";
import { Plus, Search, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navigation() {
  const [location] = useLocation();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div className="container max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group cursor-pointer">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold shadow-lg shadow-primary/20 transition-transform group-hover:scale-110">
            R
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-foreground">RentLocal</span>
        </Link>

        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant={location === "/" ? "secondary" : "ghost"} className="gap-2 hidden sm:flex">
              <Home className="w-4 h-4" />
              Browse
            </Button>
          </Link>
          <Link href="/list-item">
            <Button className="gap-2 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all">
              <Plus className="w-4 h-4" />
              List Item
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
