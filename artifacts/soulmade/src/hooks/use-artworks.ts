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
  isNew?: boolean;
}

interface SupabaseArtwork {
  id: string;
  title: string;
  medium: string;
  artist_name?: string;
  price: string | number;
  style?: string;
  image_url: string;
  is_new?: boolean;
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
    isNew: row.is_new ?? false,
  };
}

export function useArtworks() {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetch() {
      const { data, error: err } = await supabase
        .from("artworks")
        .select("*")
        .order("id", { ascending: true });

      if (err) {
        console.error("[Supabase] artworks fetch error:", err);
        setError(err.message);
      } else {
        console.log("[Supabase] artworks:", data);
        setArtworks((data as SupabaseArtwork[]).map(mapArtwork));
      }
      setLoading(false);
    }
    fetch();
  }, []);

  return { artworks, loading, error };
}
