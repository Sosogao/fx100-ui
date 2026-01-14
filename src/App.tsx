import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense, useState } from "react";
import SplashScreen from "@/components/SplashScreen";

// Lazy load pages for better performance
const Home = lazy(() => import("./pages/Home"));
const Concentrator = lazy(() => import("./pages/Concentrator"));
const FX_Home = lazy(() => import("./pages/FX_Home"));
const Trade = lazy(() => import("./pages/Trade"));
const Portfolio = lazy(() => import("./pages/Portfolio"));
const Earn = lazy(() => import("./pages/Earn"));
const Earn2 = lazy(() => import("./pages/Earn2"));
const Staking = lazy(() => import("./pages/Staking"));
const Leaderboard = lazy(() => import("./pages/Leaderboard"));
const Referrals = lazy(() => import("./pages/Referrals"));
const Stats = lazy(() => import("./pages/Stats"));
const FAQ = lazy(() => import("./pages/FAQ"));
const Bridge = lazy(() => import("./pages/Bridge"));
const NotFound = lazy(() => import("./pages/NotFound"));

// FX_ prefixed pages
const FX_Trade = lazy(() => import("./pages/FX_Trade"));
const FX_Portfolio = lazy(() => import("./pages/FX_Portfolio"));
const FX_Save = lazy(() => import("./pages/FX_Save"));
const FX_Mint = lazy(() => import("./pages/FX_Mint"));
const FX_Earn = lazy(() => import("./pages/FX_Earn"));
const FX_Staking = lazy(() => import("./pages/FX_Staking"));
const FX_Lock = lazy(() => import("./pages/FX_Lock"));
const FX_Leaderboard = lazy(() => import("./pages/FX_Leaderboard"));
const FX_Referrals = lazy(() => import("./pages/FX_Referrals"));
const FX_Stats = lazy(() => import("./pages/FX_Stats"));
const FX_FAQ = lazy(() => import("./pages/FX_FAQ"));
const FX_Bridge = lazy(() => import("./pages/FX_Bridge"));

// Concentrator pages
const C_Vault = lazy(() => import("./pages/C_Vault"));

const queryClient = new QueryClient();

// Loading component
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="animate-pulse flex flex-col items-center gap-4">
      <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      <p className="text-sm text-muted-foreground">Loading...</p>
    </div>
  </div>
);

const App = () => {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/concentrator" element={<Concentrator />} />
              <Route path="/fx-protocol" element={<FX_Home />} />
              <Route path="/trade" element={<Trade />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/earn" element={<Earn />} />
              <Route path="/earn2" element={<Earn2 />} />
              <Route path="/staking" element={<Staking />} />
              <Route path="/leaderboard" element={<Leaderboard />} />
              <Route path="/referrals" element={<Referrals />} />
              <Route path="/stats" element={<Stats />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/bridge" element={<Bridge />} />
              {/* FX_ prefixed routes */}
              <Route path="/fx-trade" element={<FX_Trade />} />
              <Route path="/fx-portfolio" element={<FX_Portfolio />} />
              <Route path="/fx-save" element={<FX_Save />} />
              <Route path="/fx-mint" element={<FX_Mint />} />
              <Route path="/fx-earn" element={<FX_Earn />} />
              <Route path="/fx-staking" element={<FX_Staking />} />
              <Route path="/fx-lock" element={<FX_Lock />} />
              <Route path="/fx-leaderboard" element={<FX_Leaderboard />} />
              <Route path="/fx-referrals" element={<FX_Referrals />} />
              <Route path="/fx-stats" element={<FX_Stats />} />
              <Route path="/fx-faq" element={<FX_FAQ />} />
              <Route path="/fx-bridge" element={<FX_Bridge />} />
              {/* Concentrator routes */}
              <Route path="/c-vault" element={<C_Vault />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
