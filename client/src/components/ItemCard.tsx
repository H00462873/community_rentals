import { Link } from "wouter";
import { motion } from "framer-motion";
import { MapPin, Tag } from "lucide-react";
import { type Item } from "@shared/schema";

interface ItemCardProps {
  item: Item;
  index?: number;
}

export function ItemCard({ item, index = 0 }: ItemCardProps) {
  return (
    <Link href={`/items/${item.id}`} className="block group cursor-pointer">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: index * 0.05 }}
        className="h-full bg-card rounded-2xl overflow-hidden border border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-black/5 hover:-translate-y-1"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <img
            src={item.imageUrl}
            alt={item.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute top-3 right-3 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold shadow-sm border border-border/50">
            ${(item.price / 100).toFixed(2)} / day
          </div>
          {!item.available && (
            <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px] flex items-center justify-center">
              <span className="bg-destructive text-destructive-foreground px-4 py-1.5 rounded-full font-bold text-sm shadow-lg">
                Rented Out
              </span>
            </div>
          )}
        </div>
        
        <div className="p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-primary bg-primary/10 px-2.5 py-1 rounded-full">
              <Tag className="w-3 h-3" />
              {item.category}
            </span>
          </div>
          
          <h3 className="font-display font-semibold text-lg text-foreground mb-1 line-clamp-1 group-hover:text-primary transition-colors">
            {item.title}
          </h3>
          
          <p className="text-muted-foreground text-sm line-clamp-2 mb-4 h-10">
            {item.description}
          </p>
          
          <div className="flex items-center gap-2 text-xs text-muted-foreground pt-4 border-t border-border/50">
            <div className="w-5 h-5 rounded-full bg-secondary flex items-center justify-center text-[10px] font-bold text-secondary-foreground">
              {item.ownerContact.charAt(0).toUpperCase()}
            </div>
            <span>Owner • Available Now</span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
