import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export interface Artwork {
  id: string;
  title: string;
  medium: string;
  artistName: string;
  price: string;
  style: string;
  imageUrl: string;
}

interface SupabaseArtwork {
  id: string;
  title: string;
  medium: string;
  artist_name?: string;
  price: string | number;
  style?: string;
  image_url: string;
  created_at?: string;
}

function mapArtwork(row: SupabaseArtwork): Artwork {
  const rawPrice = row.price;
  const price =
    typeof rawPrice === "number"
      ? `₹${rawPrice.toLocaleString("en-IN")}`
      : String(rawPrice);

  return {
    id: String(row.id),
    title: row.title ?? "",
    medium: row.medium ?? "",
    artistName: row.artist_name ?? "",
    price,
    style: row.style ?? "",
    imageUrl: row.image_url ?? "",
  };
}

export function useArtworks() {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchArtworks() {
      console.log("[Artworks] fetch start");
      try {
        const { data, error: err } = await supabase
          .from("artworks")
          .select("*")
          .order("id", { ascending: true });

        if (cancelled) return;

        if (err) {
          console.error("[Artworks] fetch error:", err.message, err);
          setError(err.message);
        } else {
          console.log("[Artworks] fetch success — count:", data?.length ?? 0);
          setArtworks((data as SupabaseArtwork[]).map(mapArtwork));
        }
      } catch (e) {
        if (cancelled) return;
        const msg = e instanceof Error ? e.message : String(e);
        console.error("[Artworks] unexpected error:", msg);
        setError(msg);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchArtworks();
    return () => { cancelled = true; };
  }, []);

  return { artworks, loading, error };
}
