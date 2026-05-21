import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export interface Artwork {
  id: string;
  title: string;
  medium: string;
  artistName: string;
  price: string;
  priceRaw: number;
  style: string;
  imageUrl: string;
  description: string;
  dimensions: string;
}

interface SupabaseArtwork {
  id: string;
  title: string;
  medium: string;
  artist_name?: string;
  price: string | number;
  style?: string;
  image_url: string;
  description?: string;
  dimensions?: string;
}

function mapArtwork(row: SupabaseArtwork): Artwork {
  const rawPrice = row.price;
  const priceRaw = typeof rawPrice === "number" ? rawPrice : parseFloat(String(rawPrice)) || 0;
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
    priceRaw,
    style: row.style ?? "",
    imageUrl: row.image_url ?? "",
    description: row.description ?? "",
    dimensions: row.dimensions ?? "",
  };
}

export function useArtworks() {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetch() {
      console.log("[Artworks] fetch start");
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

export function useArtwork(id: string) {
  const [artwork, setArtwork] = useState<Artwork | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    async function fetch() {
      const { data, error: err } = await supabase
        .from("artworks")
        .select("*")
        .eq("id", id)
        .single();

      if (err) {
        setError(err.message);
      } else if (data) {
        setArtwork(mapArtwork(data as SupabaseArtwork));
      }
      setLoading(false);
    }
    fetch();
  }, [id]);

  return { artwork, loading, error };
}
