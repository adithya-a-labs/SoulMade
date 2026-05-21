import { useEffect, useState } from "react";
import { supabaseAdmin, hasServiceRole } from "@/lib/supabase-admin";
import { CheckCircle, Clock, Loader2, User, RefreshCw, AlertTriangle } from "lucide-react";

interface Artist {
  id: string;
  name: string;
  email: string;
  instagram: string | null;
  bio: string | null;
  profile_image: string | null;
  approved: boolean;
  created_at: string;
}

export default function AdminArtists() {
  const [artists, setArtists] = useState<Artist[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [approvingId, setApprovingId] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError(null);
    console.log("[Admin] Fetching artists — service role key present:", hasServiceRole);

    const { data, error: err } = await supabaseAdmin
      .from("artists")
      .select("*")
      .order("created_at", { ascending: false });

    console.log("[Admin] Fetch result:", {
      count: data?.length ?? 0,
      error: err ? { message: err.message, code: err.code, details: err.details } : null,
      rows: data?.map((a: Artist) => ({ id: a.id, name: a.name, email: a.email, approved: a.approved })),
    });

    if (err) {
      setError(err.message);
    } else {
      setArtists((data as Artist[]) ?? []);
    }
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function approve(id: string) {
    setApprovingId(id);
    const { error: err } = await supabaseAdmin
      .from("artists")
      .update({ approved: true })
      .eq("id", id);

    if (err) {
      alert(`Failed to approve: ${err.message}`);
    } else {
      setArtists((prev) =>
        prev.map((a) => (a.id === id ? { ...a, approved: true } : a))
      );
    }
    setApprovingId(null);
  }

  const pending = artists.filter((a) => !a.approved);
  const approved = artists.filter((a) => a.approved);

  return (
    <div className="min-h-screen bg-[#FDFAF4]">
      {/* Header */}
      <div className="bg-foreground text-[#FDFAF4] px-8 py-6 border-b-4 border-[#E8317A]">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div>
            <p className="font-hand text-[#E8317A] text-xl mb-0.5">admin panel</p>
            <h1 className="font-serif text-3xl font-bold">Artist Applications</h1>
          </div>
          <div className="flex items-center gap-6 text-sm font-sans">
            <div className="text-center">
              <div className="text-2xl font-bold text-[#F0C040]">{pending.length}</div>
              <div className="text-white/60 uppercase tracking-widest text-xs">Pending</div>
            </div>
            <div className="w-px bg-white/20 self-stretch" />
            <div className="text-center">
              <div className="text-2xl font-bold text-[#7A8C3E]">{approved.length}</div>
              <div className="text-white/60 uppercase tracking-widest text-xs">Approved</div>
            </div>
            <div className="w-px bg-white/20 self-stretch" />
            <button
              onClick={load}
              disabled={loading}
              className="flex items-center gap-1.5 text-white/60 hover:text-white transition-colors disabled:opacity-40"
              title="Refresh"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
              <span className="text-xs uppercase tracking-widest">Refresh</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10">
        {/* Loading */}
        {loading && (
          <div className="flex items-center justify-center py-24 gap-3 text-foreground/50">
            <Loader2 className="w-5 h-5 animate-spin" />
            <span className="font-sans text-sm">Loading applications…</span>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="bg-[#E8317A]/10 border border-[#E8317A]/30 px-6 py-4 font-sans text-sm text-[#E8317A]">
            {error}
          </div>
        )}

        {/* Empty */}
        {!loading && !error && artists.length === 0 && (
          <div className="text-center py-24">
            <p className="font-hand text-3xl text-foreground/30">No applications yet.</p>
          </div>
        )}

        {/* Pending */}
        {!loading && pending.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <Clock className="w-4 h-4 text-[#F0C040]" />
              <h2 className="font-sans text-xs font-bold uppercase tracking-widest text-foreground/60">
                Pending Review ({pending.length})
              </h2>
            </div>
            <div className="space-y-4">
              {pending.map((artist) => (
                <ArtistRow
                  key={artist.id}
                  artist={artist}
                  onApprove={approve}
                  approving={approvingId === artist.id}
                />
              ))}
            </div>
          </section>
        )}

        {/* Approved */}
        {!loading && approved.length > 0 && (
          <section>
            <div className="flex items-center gap-3 mb-6">
              <CheckCircle className="w-4 h-4 text-[#7A8C3E]" />
              <h2 className="font-sans text-xs font-bold uppercase tracking-widest text-foreground/60">
                Approved ({approved.length})
              </h2>
            </div>
            <div className="space-y-4">
              {approved.map((artist) => (
                <ArtistRow key={artist.id} artist={artist} approved />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

interface RowProps {
  artist: Artist;
  approved?: boolean;
  onApprove?: (id: string) => void;
  approving?: boolean;
}

function ArtistRow({ artist, approved = false, onApprove, approving }: RowProps) {
  return (
    <div
      className={`bg-white border rounded-none flex gap-5 p-5 transition-shadow hover:shadow-md ${
        approved ? "border-[#7A8C3E]/30" : "border-[#F0C040]/50 border-l-4 border-l-[#F0C040]"
      }`}
    >
      {/* Avatar */}
      <div className="flex-shrink-0">
        {artist.profile_image ? (
          <img
            src={artist.profile_image}
            alt={artist.name}
            className="w-16 h-16 object-cover border border-border"
          />
        ) : (
          <div className="w-16 h-16 bg-border/30 flex items-center justify-center border border-border">
            <User className="w-6 h-6 text-foreground/30" />
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-serif text-xl font-bold text-foreground leading-tight">
              {artist.name}
            </h3>
            <div className="flex flex-wrap gap-x-4 gap-y-0.5 mt-1">
              <span className="font-sans text-xs text-foreground/50">{artist.email}</span>
              {artist.instagram && (
                <span className="font-sans text-xs text-[#1A3FBB]">{artist.instagram}</span>
              )}
              <span className="font-sans text-xs text-foreground/30">
                {new Date(artist.created_at).toLocaleDateString("en-IN", {
                  day: "numeric", month: "short", year: "numeric",
                })}
              </span>
            </div>
          </div>

          {/* Status / Action */}
          <div className="flex-shrink-0">
            {approved ? (
              <span className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-[#7A8C3E] bg-[#7A8C3E]/10 px-3 py-1.5 border border-[#7A8C3E]/20">
                <CheckCircle className="w-3.5 h-3.5" />
                Approved
              </span>
            ) : (
              <button
                onClick={() => onApprove?.(artist.id)}
                disabled={approving}
                className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-white bg-foreground px-4 py-2 hover:bg-[#E8317A] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {approving ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    Approving…
                  </>
                ) : (
                  "Approve"
                )}
              </button>
            )}
          </div>
        </div>

        {artist.bio && (
          <p className="font-sans text-sm text-foreground/65 mt-2 leading-relaxed line-clamp-2">
            {artist.bio}
          </p>
        )}
      </div>
    </div>
  );
}
