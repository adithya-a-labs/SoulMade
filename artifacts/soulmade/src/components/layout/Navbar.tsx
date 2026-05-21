import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Search, Heart, ShoppingCart, Menu, Upload, User, LogOut, LayoutDashboard } from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";

export function Navbar() {
  const { user, artist, signOut } = useAuth();
  const [, navigate] = useLocation();
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  async function handleSignOut() {
    await signOut();
    navigate("/");
  }

  return (
    <motion.nav
      className="sticky top-0 z-50 border-b border-dashed border-border"
      animate={{
        backgroundColor: scrolled ? "rgba(245,240,232,0.97)" : "rgba(245,240,232,0.80)",
        boxShadow: scrolled
          ? "0 4px 24px -4px rgba(0,0,0,0.10)"
          : "0 0 0 0 rgba(0,0,0,0)",
        backdropFilter: scrolled ? "blur(16px)" : "blur(8px)",
      }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* Mobile Menu */}
        <button className="md:hidden text-foreground hover:text-primary transition-colors duration-200">
          <Menu className="w-6 h-6" />
        </button>

        {/* Logo */}
        <Link href="/" className="font-serif text-3xl font-bold tracking-tight z-10 flex-shrink-0 group">
          <span className="text-foreground transition-colors duration-200 group-hover:text-primary">Soul</span>
          <span className="text-primary transition-colors duration-200 group-hover:text-secondary">Made</span>
          <span className="text-primary">.</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8 font-sans font-medium text-sm">
          {[
            { href: "/gallery", label: "Gallery" },
            { href: "/artists", label: "Artists" },
          ].map(({ href, label }) => {
            const active = location === href;
            return (
              <Link
                key={href}
                href={href}
                className="relative text-foreground hover:text-primary transition-colors duration-200 group py-1"
              >
                {label}
                <span
                  className={`absolute bottom-0 left-0 h-px bg-primary transition-all duration-300 ease-out
                    ${active ? "w-full" : "w-0 group-hover:w-full"}`}
                />
              </Link>
            );
          })}

          {user && artist ? (
            <>
              <span className="text-foreground/30">·</span>
              {artist.approved && (
                <Link
                  href="/upload"
                  data-testid="nav-submit-work"
                  className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-[#E8317A] hover:text-foreground transition-colors duration-200 border-b border-dashed border-[#E8317A]/40 hover:border-foreground/40 pb-0.5"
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
                className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-[#E8317A] hover:text-foreground transition-colors duration-200 border-b border-dashed border-[#E8317A]/40 hover:border-foreground/40 pb-0.5"
              >
                <Upload className="w-3.5 h-3.5" />
                Submit Work
              </Link>
            </>
          )}
        </div>

        {/* Icons */}
        <div className="flex items-center space-x-4 md:space-x-5">
          {[
            { icon: Search, label: "Search" },
          ].map(({ icon: Icon, label }) => (
            <motion.button
              key={label}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="text-foreground hover:text-primary transition-colors duration-200"
            >
              <Icon className="w-5 h-5" />
            </motion.button>
          ))}

          <motion.button
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.18 }}
            className="text-foreground hover:text-primary transition-colors duration-200 relative hidden md:block"
          >
            <Heart className="w-5 h-5" />
            <span className="absolute -top-2 -right-2 bg-secondary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">3</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.18 }}
            className="text-foreground hover:text-primary transition-colors duration-200"
          >
            <ShoppingCart className="w-5 h-5" />
          </motion.button>

          {user ? (
            <div className="hidden md:flex items-center gap-3 pl-2 border-l border-dashed border-border">
              <Link
                href="/studio"
                className="flex items-center gap-1.5 font-sans text-xs font-medium text-foreground/60 hover:text-foreground transition-colors duration-200"
                title="Your studio"
              >
                <LayoutDashboard className="w-4 h-4" />
                Studio
              </Link>
              <motion.button
                onClick={handleSignOut}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="text-foreground/40 hover:text-[#E8317A] transition-colors duration-200"
                title="Sign out"
              >
                <LogOut className="w-4 h-4" />
              </motion.button>
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-3 pl-2 border-l border-dashed border-border">
              <Link
                href="/login"
                className="font-sans text-xs font-medium text-foreground/60 hover:text-foreground transition-colors duration-200 flex items-center gap-1"
              >
                <User className="w-4 h-4" />
                Sign in
              </Link>
            </div>
          )}
        </div>
      </div>
    </motion.nav>
  );
}
