import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { AnimatePresence, motion } from "framer-motion";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import Home from "@/pages/Home";
import Gallery from "@/pages/Gallery";
import Artists from "@/pages/Artists";
import AdminArtists from "@/pages/AdminArtists";
import ArtworkUpload from "@/pages/ArtworkUpload";
import Login from "@/pages/Login";
import Signup from "@/pages/Signup";
import Studio from "@/pages/Studio";
import NotFound from "@/pages/not-found";
import { useEffect } from "react";

const queryClient = new QueryClient();

const pageTransition = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
};

function ProtectedUpload() {
  const { user, artist, loading } = useAuth();
  const [, navigate] = useLocation();

  useEffect(() => {
    if (loading) return;
    if (!user) { navigate("/login"); return; }
    if (artist && !artist.approved) { navigate("/studio"); }
  }, [user, artist, loading, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-[#E8317A] border-t-transparent animate-spin" />
      </div>
    );
  }

  if (!user || (artist && !artist.approved)) return null;
  return <ArtworkUpload />;
}

function PublicLayout() {
  const [location] = useLocation();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location}
            {...pageTransition}
            style={{ minHeight: "100%" }}
          >
            <Switch>
              <Route path="/" component={Home} />
              <Route path="/gallery" component={Gallery} />
              <Route path="/artists" component={Artists} />
              <Route path="/studio" component={Studio} />
              <Route path="/upload" component={ProtectedUpload} />
              <Route component={NotFound} />
            </Switch>
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}

function Router() {
  return (
    <Switch>
      {/* Admin — no Navbar/Footer */}
      <Route path="/admin/artists" component={AdminArtists} />

      {/* Auth pages — no Navbar/Footer */}
      <Route path="/login" component={Login} />
      <Route path="/signup" component={Signup} />

      {/* Public site with page transitions */}
      <Route component={PublicLayout} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <AuthProvider>
            <Router />
          </AuthProvider>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
