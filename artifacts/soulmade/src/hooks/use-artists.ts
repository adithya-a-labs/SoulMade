import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export interface Artist {
  id: string;
  name: string;
  email: string;
  instagram: string | null;
  bio: string | null;
  profile_image: string | null;
  approved: boolean;
  created_at: string;
}

export function useArtists() {
  const [artists, setArtists] = useState<Artist[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchArtists() {
      console.log("[Artists] fetch start");
      try {
        const { data, error: err } = await supabase
          .from("artists")
          .select("*")
          .eq("approved", true)
          .order("created_at", { ascending: false });

        if (cancelled) return;

        if (err) {
          console.error("[Artists] fetch error:", err.message, err);
          setError(err.message);
        } else {
          console.log("[Artists] fetch success — count:", data?.length ?? 0);
          setArtists(data as Artist[]);
        }
      } catch (e) {
        if (cancelled) return;
        const msg = e instanceof Error ? e.message : String(e);
        console.error("[Artists] unexpected error:", msg);
        setError(msg);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchArtists();
    return () => { cancelled = true; };
  }, []);

  return { artists, loading, error };
}
