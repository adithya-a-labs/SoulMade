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

// Module-level promise cache — shared across all component instances.
// Cleared on error so the next render can retry.
let artworksCachePromise: Promise<Artwork[]> | null = null;

function fetchArtworks(): Promise<Artwork[]> {
  if (!artworksCachePromise) {
    artworksCachePromise = supabase
      .from("artworks")
      .select("*")
      .order("id", { ascending: true })
      .then(({ data, error }) => {
        if (error) {
          artworksCachePromise = null; // Allow retry
          throw error;
        }
        return (data as SupabaseArtwork[]).map(mapArtwork);
      })
      .catch((err) => {
        artworksCachePromise = null;
        throw err;
      });
  }
  return artworksCachePromise;
}

export function useArtworks() {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    fetchArtworks()
      .then((data) => {
        if (!cancelled) {
          setArtworks(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError((err as Error).message ?? "Failed to load artworks");
          setLoading(false);
        }
      });

    return () => { cancelled = true; };
  }, []);

  return { artworks, loading, error };
}
