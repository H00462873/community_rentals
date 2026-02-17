import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navigation } from "@/components/Navigation";
import Home from "@/pages/Home";
import ItemDetail from "@/pages/ItemDetail";
import ListItem from "@/pages/ListItem";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />
      <main className="flex-1">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/items/:id" component={ItemDetail} />
          <Route path="/list-item" component={ListItem} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <footer className="bg-background border-t border-border/50 py-12 text-center text-sm text-muted-foreground">
        <p>© 2025 RentLocal. Built for the community.</p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
