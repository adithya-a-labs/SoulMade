import { Switch, Route, Router as WouterRouter } from "wouter";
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
import ArtworkDetail from "@/pages/ArtworkDetail";
import Checkout from "@/pages/Checkout";
import OrderConfirmed from "@/pages/OrderConfirmed";
import Login from "@/pages/Login";
import Signup from "@/pages/Signup";
import Studio from "@/pages/Studio";
import NotFound from "@/pages/not-found";
import { useEffect } from "react";
import { useLocation } from "wouter";

const queryClient = new QueryClient();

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

function Router() {
  return (
    <Switch>
      {/* Admin — no Navbar/Footer */}
      <Route path="/admin/artists" component={AdminArtists} />

      {/* Auth pages — no Navbar/Footer */}
      <Route path="/login" component={Login} />
      <Route path="/signup" component={Signup} />

      {/* Checkout flow — no Navbar/Footer (immersive) */}
      <Route path="/checkout/:id" component={Checkout} />
      <Route path="/order-confirmed" component={OrderConfirmed} />

      {/* Public site */}
      <Route>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1">
            <Switch>
              <Route path="/" component={Home} />
              <Route path="/gallery" component={Gallery} />
              <Route path="/artists" component={Artists} />
              <Route path="/artwork/:id" component={ArtworkDetail} />
              <Route path="/studio" component={Studio} />
              <Route path="/upload" component={ProtectedUpload} />
              <Route component={NotFound} />
            </Switch>
          </main>
          <Footer />
        </div>
      </Route>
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
