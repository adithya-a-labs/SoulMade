import { Link, useLocation } from "wouter";
import { Search, Heart, ShoppingCart, Menu, Upload, User, LogOut, LayoutDashboard } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export function Navbar() {
  const { user, artist, signOut } = useAuth();
  const [, navigate] = useLocation();

  async function handleSignOut() {
    await signOut();
    navigate("/");
  }

  return (
    <nav className="sticky top-0 z-50 bg-[#F5F0E8]/80 backdrop-blur-md border-b border-border border-dashed">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* Mobile Menu */}
        <button className="md:hidden text-foreground hover:text-primary transition-colors">
          <Menu className="w-6 h-6" />
        </button>

        {/* Logo */}
        <Link href="/" className="font-serif text-3xl font-bold tracking-tight z-10 flex-shrink-0 group">
          <span className="text-foreground group-hover:text-primary transition-colors">Soul</span>
          <span className="text-primary group-hover:text-secondary transition-colors">Made</span>
          <span className="text-primary">.</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8 font-sans font-medium text-sm">
          <Link href="/gallery" className="text-foreground hover:text-primary transition-colors hover:-translate-y-0.5 transform inline-block">
            Gallery
          </Link>
          <Link href="/artists" className="text-foreground hover:text-primary transition-colors hover:-translate-y-0.5 transform inline-block">
            Artists
          </Link>

          {user && artist ? (
            <>
              <span className="text-foreground/30">·</span>
              {artist.approved && (
                <Link
                  href="/upload"
                  data-testid="nav-submit-work"
                  className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-[#E8317A] hover:text-foreground transition-colors hover:-translate-y-0.5 transform border-b border-dashed border-[#E8317A]/40 hover:border-foreground/40 pb-0.5"
                >
                  <Upload className="w-3.5 h-3.5" />
                  Submit Work
                </Link>
              )}
            </>
          ) : (
            <>
              <span className="text-foreground/30">·</span>
              <Link
                href="/signup"
                data-testid="nav-submit-work"
                className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-[#E8317A] hover:text-foreground transition-colors hover:-translate-y-0.5 transform border-b border-dashed border-[#E8317A]/40 hover:border-foreground/40 pb-0.5"
              >
                <Upload className="w-3.5 h-3.5" />
                Submit Work
              </Link>
            </>
          )}
        </div>

        {/* Icons */}
        <div className="flex items-center space-x-4 md:space-x-5">
          <button className="text-foreground hover:text-primary transition-colors relative group">
            <Search className="w-5 h-5 group-hover:scale-110 transform transition-transform" />
          </button>
          <button className="text-foreground hover:text-primary transition-colors relative group hidden md:block">
            <Heart className="w-5 h-5 group-hover:scale-110 transform transition-transform" />
            <span className="absolute -top-2 -right-2 bg-secondary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">3</span>
          </button>
          <button className="text-foreground hover:text-primary transition-colors relative group">
            <ShoppingCart className="w-5 h-5 group-hover:scale-110 transform transition-transform" />
          </button>

          {user ? (
            <div className="hidden md:flex items-center gap-3 pl-2 border-l border-dashed border-border">
              <Link
                href="/studio"
                className="flex items-center gap-1.5 font-sans text-xs font-medium text-foreground/60 hover:text-foreground transition-colors"
                title="Your studio"
              >
                <LayoutDashboard className="w-4 h-4" />
                Studio
              </Link>
              <button
                onClick={handleSignOut}
                className="text-foreground/40 hover:text-[#E8317A] transition-colors"
                title="Sign out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-3 pl-2 border-l border-dashed border-border">
              <Link
                href="/login"
                className="font-sans text-xs font-medium text-foreground/60 hover:text-foreground transition-colors flex items-center gap-1"
              >
                <User className="w-4 h-4" />
                Sign in
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
