import { useState, FormEvent } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, AlertCircle, Mail } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const inputCls =
  "w-full font-sans text-sm text-foreground bg-white border border-[#D4C9B0] px-4 py-3 outline-none focus:border-[#E8317A] focus:ring-1 focus:ring-[#E8317A]/30 transition-colors placeholder:text-foreground/30";

export default function Signup() {
  const [, navigate] = useLocation();
  const { signUp } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [needsConfirmation, setNeedsConfirmation] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    if (!name.trim()) { setError("Please enter your name."); return; }
    if (password.length < 6) { setError("Password must be at least 6 characters."); return; }
    if (password !== confirm) { setError("Passwords do not match."); return; }

    setLoading(true);
    const result = await signUp(name.trim(), email.trim(), password);
    setLoading(false);

    if (result.error) {
      setError(result.error);
    } else if (result.needsConfirmation) {
      setNeedsConfirmation(true);
    } else {
      navigate("/studio");
    }
  }

  if (needsConfirmation) {
    return (
      <div className="min-h-screen bg-[#F5F0E8] flex flex-col items-center justify-center px-6">
        <Link href="/" className="font-serif text-3xl font-bold mb-12">
          <span className="text-foreground">Soul</span>
          <span className="text-[#E8317A]">Made</span>
          <span className="text-[#E8317A]">.</span>
        </Link>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md"
        >
          <div className="relative bg-card p-8 pb-10 border border-border/60 shadow-xl text-center">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-5 bg-[#F0C040]/60 border border-[#F0C040]/30 -rotate-1 shadow-sm" />
            <div className="w-16 h-16 rounded-full bg-[#1A3FBB]/10 flex items-center justify-center mx-auto mb-5">
              <Mail className="w-8 h-8 text-[#1A3FBB]" />
            </div>
            <span className="font-hand text-2xl text-[#E8317A] block mb-1">almost there.</span>
            <h2 className="font-serif text-3xl font-black text-foreground mb-3">Check your email.</h2>
            <p className="font-sans text-sm text-foreground/60 leading-relaxed">
              We've sent a confirmation link to <strong>{email}</strong>. Click it to activate your account, then come back and sign in.
            </p>
            <div className="mt-8 pt-6 border-t border-dashed border-border">
              <Link href="/login" className="font-sans text-sm text-[#E8317A] font-medium hover:underline">
                Go to sign in →
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F0E8] flex flex-col items-center justify-center px-6 py-12 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#E8317A]/8 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#1A3FBB]/8 rounded-full blur-[80px] pointer-events-none" />

      <Link href="/" className="font-serif text-3xl font-bold mb-10 z-10">
        <span className="text-foreground">Soul</span>
        <span className="text-[#E8317A]">Made</span>
        <span className="text-[#E8317A]">.</span>
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="relative bg-card p-8 pb-10 border border-border/60 shadow-xl">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-28 h-5 bg-[#E8317A]/30 border border-[#E8317A]/20 rotate-1 shadow-sm" />

          <div className="mb-8">
            <span className="font-hand text-2xl text-[#E8317A] block mb-1">join us.</span>
            <h1 className="font-serif text-4xl font-black text-foreground leading-none">Create your studio.</h1>
            <p className="font-sans text-sm text-foreground/55 mt-2 leading-relaxed">
              Your application will be reviewed. Once approved, you can start uploading.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block font-sans text-xs font-semibold uppercase tracking-widest text-foreground/60 mb-1.5">
                Your Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Ira Sharma"
                required
                autoComplete="name"
                className={inputCls}
              />
            </div>

            <div>
              <label className="block font-sans text-xs font-semibold uppercase tracking-widest text-foreground/60 mb-1.5">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                autoComplete="email"
                className={inputCls}
              />
            </div>

            <div>
              <label className="block font-sans text-xs font-semibold uppercase tracking-widest text-foreground/60 mb-1.5">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="at least 6 characters"
                required
                autoComplete="new-password"
                className={inputCls}
              />
            </div>

            <div>
              <label className="block font-sans text-xs font-semibold uppercase tracking-widest text-foreground/60 mb-1.5">
                Confirm Password
              </label>
              <input
                type="password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                placeholder="••••••••"
                required
                autoComplete="new-password"
                className={inputCls}
              />
            </div>

            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-start gap-2 bg-[#E8317A]/10 border border-[#E8317A]/30 px-4 py-3"
                >
                  <AlertCircle className="w-4 h-4 text-[#E8317A] mt-0.5 flex-shrink-0" />
                  <p className="font-sans text-sm text-[#E8317A]">{error}</p>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-foreground text-[#FDFAF4] font-sans font-semibold px-8 py-4 hover:bg-[#E8317A] transition-colors shadow-md disabled:opacity-50 disabled:cursor-not-allowed mt-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Creating your studio…
                </>
              ) : (
                "Apply to join"
              )}
            </button>

            <p className="font-sans text-xs text-center text-foreground/35">
              Applications are reviewed by the SoulMade team. You'll be notified once approved.
            </p>
          </form>

          <div className="mt-6 pt-6 border-t border-dashed border-border text-center">
            <p className="font-sans text-sm text-foreground/55">
              Already have an account?{" "}
              <Link href="/login" className="text-[#E8317A] font-medium hover:underline">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
