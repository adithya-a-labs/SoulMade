// @refresh reset
import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import type { Session, User } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";

export interface ArtistProfile {
  id: string;
  name: string;
  email: string;
  instagram: string | null;
  bio: string | null;
  profile_image: string | null;
  approved: boolean;
}

interface AuthContextValue {
  user: User | null;
  session: Session | null;
  artist: ArtistProfile | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  signUp: (name: string, email: string, password: string) => Promise<{ error?: string; needsConfirmation?: boolean }>;
  signOut: () => Promise<void>;
  refreshArtist: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

async function fetchArtistByEmail(email: string): Promise<ArtistProfile | null> {
  const { data, error } = await supabase
    .from("artists")
    .select("id, name, email, instagram, bio, profile_image, approved")
    .eq("email", email)
    .maybeSingle();

  if (error) {
    console.error("[Auth] fetchArtistByEmail error:", {
      message: error.message,
      code: error.code,
      details: error.details,
      hint: error.hint,
    });
    return null;
  }
  return data as ArtistProfile | null;
}

async function createArtistRow(opts: {
  name: string;
  email: string;
  auth_user_id: string;
}): Promise<{ ok: boolean; error?: string }> {
  console.log("[Auth] Creating artist row:", opts);

  const { error } = await supabase.from("artists").insert({
    name: opts.name.trim(),
    email: opts.email.trim().toLowerCase(),
    approved: false,
    auth_user_id: opts.auth_user_id,
  });

  if (error) {
    console.error("[Auth] Artist insert failed:", {
      message: error.message,
      code: error.code,
      details: error.details,
      hint: error.hint,
    });
    return { ok: false, error: error.message };
  }

  console.log("[Auth] Artist row created successfully for:", opts.email);
  return { ok: true };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [artist, setArtist] = useState<ArtistProfile | null>(null);
  const [loading, setLoading] = useState(true);

  async function loadArtist(email: string) {
    const a = await fetchArtistByEmail(email);
    setArtist(a);
    return a;
  }

  useEffect(() => {
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      console.log("[Auth] Initial session:", session ? `user=${session.user.email}` : "none");
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user?.email) {
        await loadArtist(session.user.email);
      }
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        console.log("[Auth] State change:", event, {
          userId: session?.user?.id,
          email: session?.user?.email,
        });

        setSession(session);
        setUser(session?.user ?? null);

        if (session?.user?.email) {
          let a = await loadArtist(session.user.email);

          // After email confirmation the user signs in for the first time —
          // if no artist row exists yet (insert was blocked by RLS with anon key),
          // create it now using the authenticated session.
          if (!a && event === "SIGNED_IN") {
            const nameFromMeta = session.user.user_metadata?.name as string | undefined;
            if (nameFromMeta) {
              console.log("[Auth] No artist row found after SIGNED_IN — creating now with authenticated session");
              const result = await createArtistRow({
                name: nameFromMeta,
                email: session.user.email,
                auth_user_id: session.user.id,
              });
              if (result.ok) {
                a = await loadArtist(session.user.email);
              }
            }
          }
        } else {
          setArtist(null);
        }
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  async function refreshArtist() {
    if (user?.email) await loadArtist(user.email);
  }

  async function signIn(email: string, password: string) {
    console.log("[Auth] signIn attempt:", email);

    const { data, error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      console.error("[Auth] signIn error:", {
        message: error.message,
        code: (error as any).code,
        status: error.status,
      });
      return { error: error.message };
    }

    console.log("[Auth] signIn success:", { userId: data.user?.id, email: data.user?.email });
    return {};
  }

  async function signUp(name: string, email: string, password: string) {
    console.log("[Auth] signUp attempt:", { name, email });

    // Store name in auth user metadata so we can create the artist row
    // even if email confirmation is required (via SIGNED_IN event).
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { name } },
    });

    console.log("[Auth] signUp result:", {
      userId: data.user?.id,
      sessionExists: !!data.session,
      identitiesCount: data.user?.identities?.length,
      error: error
        ? { message: error.message, code: (error as any).code, status: error.status }
        : null,
    });

    if (error) return { error: error.message };
    if (!data.user) return { error: "Signup failed. Please try again." };

    // If identities is empty, this email is already registered
    if (data.user.identities?.length === 0) {
      return { error: "An account with this email already exists. Please sign in instead." };
    }

    // The SIGNED_IN event fires immediately (when email confirmation is disabled)
    // and may have already created the artist row before this point.
    // Check first to avoid duplicates.
    const alreadyExists = await fetchArtistByEmail(email.trim().toLowerCase());
    if (alreadyExists) {
      console.log("[Auth] Artist row already created by SIGNED_IN event — skipping duplicate insert");
      const needsConfirmation = !data.session;
      return { needsConfirmation };
    }

    // Attempt to insert the artist row.
    // If email confirmation is required (no session), this may be blocked by RLS —
    // the SIGNED_IN handler above will retry with the authenticated session.
    const result = await createArtistRow({
      name,
      email,
      auth_user_id: data.user.id,
    });

    if (!result.ok) {
      const isRlsBlock =
        result.error?.includes("row-level security") ||
        result.error?.includes("new row violates") ||
        (result.error ?? "").toLowerCase().includes("permission");

      if (!isRlsBlock) {
        // Hard failure — roll back the auth user
        await supabase.auth.signOut();
        return { error: `Could not create your artist profile: ${result.error}` };
      }

      console.warn("[Auth] Artist insert blocked (likely RLS with no session) — will retry on SIGNED_IN event");
    }

    const needsConfirmation = !data.session;
    return { needsConfirmation };
  }

  async function signOut() {
    console.log("[Auth] Signing out");
    await supabase.auth.signOut();
    setArtist(null);
    setUser(null);
    setSession(null);
  }

  return (
    <AuthContext.Provider value={{ user, session, artist, loading, signIn, signUp, signOut, refreshArtist }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
