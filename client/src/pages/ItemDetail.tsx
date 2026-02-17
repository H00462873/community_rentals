import { useItem } from "@/hooks/use-items";
import { useRoute, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowLeft, User, Phone, Tag, ShieldCheck, Clock } from "lucide-react";
import { motion } from "framer-motion";

export default function ItemDetail() {
  const [, params] = useRoute("/items/:id");
  const id = parseInt(params?.id || "0");
  const { data: item, isLoading, error } = useItem(id);

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 animate-pulse">
        <div className="h-8 w-32 bg-secondary rounded-lg mb-8" />
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="bg-secondary rounded-3xl h-[500px]" />
          <div className="space-y-6">
            <div className="h-12 w-3/4 bg-secondary rounded-xl" />
            <div className="h-6 w-1/4 bg-secondary rounded-lg" />
            <div className="h-40 w-full bg-secondary rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !item) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-2xl font-bold mb-4">Item not found</h2>
        <Link href="/">
          <Button>Return Home</Button>
        </Link>
      </div>
    );
  }

  const handleContact = () => {
    // Simple mailto for now
    window.location.href = `mailto:?subject=Inquiry about ${item.title}&body=Hi, I'm interested in renting your ${item.title}...`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <Link href="/">
        <Button variant="ghost" className="mb-8 pl-0 hover:pl-2 transition-all gap-2 text-muted-foreground hover:text-foreground">
          <ArrowLeft className="w-4 h-4" />
          Back to browsing
        </Button>
      </Link>

      <div className="grid lg:grid-cols-2 gap-12 items-start">
        {/* Image Column */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative rounded-3xl overflow-hidden bg-muted aspect-[4/3] shadow-2xl shadow-black/5"
        >
          <img 
            src={item.imageUrl} 
            alt={item.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-6 left-6">
            <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-background/90 backdrop-blur-md text-sm font-semibold shadow-sm text-foreground">
              <Tag className="w-4 h-4 text-primary" />
              {item.category}
            </span>
          </div>
        </motion.div>

        {/* Content Column */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-8"
        >
          <div>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4 leading-tight">
              {item.title}
            </h1>
            <div className="flex items-center gap-4 text-2xl font-medium text-primary">
              ${(item.price / 100).toFixed(2)}
              <span className="text-lg text-muted-foreground font-normal">/ day</span>
            </div>
          </div>

          <div className="prose prose-lg text-muted-foreground leading-relaxed">
            <p>{item.description}</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 py-6 border-y border-border/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-sm">Verified Owner</p>
                <p className="text-xs text-muted-foreground">Identity checked</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-sm">Quick Response</p>
                <p className="text-xs text-muted-foreground">Usually replies in 1hr</p>
              </div>
            </div>
          </div>

          <div className="bg-card p-6 rounded-2xl border border-border/50 shadow-sm space-y-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-lg font-bold text-secondary-foreground">
                  {item.ownerContact.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-semibold text-foreground">Listed by Owner</p>
                  <p className="text-sm text-muted-foreground">{item.ownerContact}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-sm font-semibold ${item.available ? 'text-green-600' : 'text-red-500'}`}>
                  {item.available ? '● Available' : '● Unavailable'}
                </p>
              </div>
            </div>

            <Button 
              className="w-full h-14 text-lg font-semibold rounded-xl shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all"
              onClick={handleContact}
              disabled={!item.available}
            >
              <Phone className="w-5 h-5 mr-2" />
              {item.available ? 'Contact to Rent' : 'Currently Unavailable'}
            </Button>
            <p className="text-xs text-center text-muted-foreground mt-2">
              You won't be charged yet. This will open your email client.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
