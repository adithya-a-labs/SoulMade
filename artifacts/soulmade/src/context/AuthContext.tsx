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
  if (error || !data) return null;
  return data as ArtistProfile;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [artist, setArtist] = useState<ArtistProfile | null>(null);
  const [loading, setLoading] = useState(true);

  async function loadArtist(email: string) {
    const a = await fetchArtistByEmail(email);
    setArtist(a);
  }

  useEffect(() => {
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user?.email) {
        await loadArtist(session.user.email);
      }
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        if (session?.user?.email) {
          await loadArtist(session.user.email);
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
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { error: error.message };
    return {};
  }

  async function signUp(name: string, email: string, password: string) {
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) return { error: error.message };
    if (!data.user) return { error: "Signup failed. Please try again." };

    const { error: insertErr } = await supabase.from("artists").insert({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      approved: false,
      auth_user_id: data.user.id,
    });

    if (insertErr) {
      await supabase.auth.signOut();
      return { error: `Could not create your artist profile: ${insertErr.message}` };
    }

    const needsConfirmation = !data.session;
    return { needsConfirmation };
  }

  async function signOut() {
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
