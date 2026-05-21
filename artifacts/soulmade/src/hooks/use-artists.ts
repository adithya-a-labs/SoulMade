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

// Module-level promise cache — shared across all component instances.
// Cleared on error so the next render can retry.
let artistsCachePromise: Promise<Artist[]> | null = null;

function fetchArtists(): Promise<Artist[]> {
  if (!artistsCachePromise) {
    artistsCachePromise = supabase
      .from("artists")
      .select("*")
      .eq("approved", true)
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (error) {
          artistsCachePromise = null; // Allow retry
          throw error;
        }
        return data as Artist[];
      })
      .catch((err) => {
        artistsCachePromise = null;
        throw err;
      });
  }
  return artistsCachePromise;
}

export function useArtists() {
  const [artists, setArtists] = useState<Artist[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    fetchArtists()
      .then((data) => {
        if (!cancelled) {
          setArtists(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError((err as Error).message ?? "Failed to load artists");
          setLoading(false);
        }
      });

    return () => { cancelled = true; };
  }, []);

  return { artists, loading, error };
}
