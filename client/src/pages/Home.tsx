import { useState } from "react";
import { useItems } from "@/hooks/use-items";
import { ItemCard } from "@/components/ItemCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Filter, Layers } from "lucide-react";
import { motion } from "framer-motion";

const CATEGORIES = ["All", "Tools", "Electronics", "Camping", "Party", "Misc"];

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  
  // Debounce search could be added here, but for MVP simple state is fine
  const { data: items, isLoading, error } = useItems({ 
    search: search || undefined,
    category: category === "All" ? undefined : category 
  });

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Hero Section */}
      <div className="relative bg-secondary/30 pt-12 pb-20 px-4">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display font-bold text-foreground tracking-tight"
          >
            Rent from your <span className="text-primary">neighbors</span>.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            Borrow tools, party gear, and electronics from people nearby. 
            Save money and reduce waste.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-xl mx-auto mt-8 relative"
          >
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <Input
                placeholder="Search for drills, cameras, tents..."
                className="pl-12 h-14 rounded-2xl bg-background border-2 border-transparent shadow-lg shadow-black/5 focus-visible:ring-0 focus-visible:border-primary/20 text-lg transition-all"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        {/* Category Filters */}
        <div className="bg-card p-2 rounded-2xl shadow-sm border border-border/50 mb-8 overflow-x-auto flex gap-2 items-center justify-start md:justify-center mx-auto max-w-fit">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`
                px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap
                ${category === cat 
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/20" 
                  : "bg-transparent text-muted-foreground hover:bg-secondary hover:text-secondary-foreground"
                }
              `}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results Grid */}
        <div className="space-y-6">
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <div key={i} className="bg-card rounded-2xl h-[340px] animate-pulse border border-border/50" />
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-20">
              <p className="text-destructive font-medium">Failed to load items. Please try again.</p>
            </div>
          ) : items?.length === 0 ? (
            <div className="text-center py-20 bg-card rounded-3xl border border-dashed border-border">
              <div className="w-16 h-16 bg-secondary/50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Layers className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">No items found</h3>
              <p className="text-muted-foreground max-w-sm mx-auto mb-6">
                We couldn't find any items matching your search. Try adjusting your filters or browse all categories.
              </p>
              <Button onClick={() => { setSearch(""); setCategory("All"); }} variant="outline">
                Clear Filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {items?.map((item, index) => (
                <ItemCard key={item.id} item={item} index={index} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
