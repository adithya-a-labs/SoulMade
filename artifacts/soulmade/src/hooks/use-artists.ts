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
    async function fetch() {
      const { data, error: err } = await supabase
        .from("artists")
        .select("*")
        .eq("approved", true)
        .order("created_at", { ascending: false });

      if (err) {
        console.error("[Supabase] artists fetch error:", err);
        setError(err.message);
      } else {
        console.log("[Supabase] artists:", data);
        setArtists(data as Artist[]);
      }
      setLoading(false);
    }
    fetch();
  }, []);

  return { artists, loading, error };
}
