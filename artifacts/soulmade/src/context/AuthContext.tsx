// @refresh reset
import { createContext, useContext, useEffect, useRef, useState, ReactNode } from "react";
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
    console.error("[Auth] fetchArtistByEmail error:", error.message);
    return null;
  }
  return data as ArtistProfile | null;
}

async function createArtistRow(opts: {
  name: string;
  email: string;
  auth_user_id: string;
}): Promise<{ ok: boolean; error?: string }> {
  console.log("[Auth] Creating artist row:", opts.email);

  const { error } = await supabase.from("artists").insert({
    name: opts.name.trim(),
    email: opts.email.trim().toLowerCase(),
    approved: false,
    auth_user_id: opts.auth_user_id,
  });

  if (error) {
    console.error("[Auth] Artist insert failed:", error.message, error.code);
    return { ok: false, error: error.message };
  }

  console.log("[Auth] Artist row created:", opts.email);
  return { ok: true };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [artist, setArtist] = useState<ArtistProfile | null>(null);
  const [loading, setLoading] = useState(true);

  // Track the access token of the last session we fully processed.
  // Supabase fires SIGNED_IN / TOKEN_REFRESHED on every Vite HMR reconnect
  // for an already-active session. We skip those to avoid waterfall re-fetches.
  const processedTokenRef = useRef<string | null>(null);

  async function loadArtist(email: string) {
    const a = await fetchArtistByEmail(email);
    setArtist(a);
    return a;
  }

  useEffect(() => {
    // 1. Restore session synchronously from storage on first mount
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user?.email) {
        processedTokenRef.current = session.access_token;
        await loadArtist(session.user.email);
      }
      setLoading(false);
    });

    // 2. Subscribe to auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        // Deduplicate: Vite HMR reconnects re-fire SIGNED_IN / TOKEN_REFRESHED
        // for the exact same session. Skip processing if the token hasn't changed.
        if (
          (event === "SIGNED_IN" || event === "TOKEN_REFRESHED") &&
          session?.access_token &&
          session.access_token === processedTokenRef.current
        ) {
          return;
        }

        if (session?.access_token) {
          processedTokenRef.current = session.access_token;
        } else {
          processedTokenRef.current = null;
        }

        setSession(session);
        setUser(session?.user ?? null);

        if (session?.user?.email) {
          let a = await loadArtist(session.user.email);

          // First SIGNED_IN after email confirmation — artist row may not exist yet
          // (anon-key insert was blocked by RLS). Create it now with the authed session.
          if (!a && event === "SIGNED_IN") {
            const nameFromMeta = session.user.user_metadata?.name as string | undefined;
            if (nameFromMeta) {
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
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      console.error("[Auth] signIn error:", error.message);
      return { error: error.message };
    }

    console.log("[Auth] signIn success:", data.user?.email);
    return {};
  }

  async function signUp(name: string, email: string, password: string) {
    console.log("[Auth] signUp:", email);

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { name } },
    });

    if (error) return { error: error.message };
    if (!data.user) return { error: "Signup failed. Please try again." };

    if (data.user.identities?.length === 0) {
      return { error: "An account with this email already exists. Please sign in instead." };
    }

    // The SIGNED_IN event may have already created the artist row — check first
    const alreadyExists = await fetchArtistByEmail(email.trim().toLowerCase());
    if (alreadyExists) {
      return { needsConfirmation: !data.session };
    }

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
        await supabase.auth.signOut();
        return { error: `Could not create your artist profile: ${result.error}` };
      }
    }

    return { needsConfirmation: !data.session };
  }

  async function signOut() {
    await supabase.auth.signOut();
    processedTokenRef.current = null;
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
