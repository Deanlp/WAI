import "server-only";
import { cache } from "react";
import { createClient, getUser } from "@/lib/supabase/server";
import { KITS, getKitCopy, type KitCopy } from "@/lib/kits";

export type KitListing = KitCopy & {
  id: string | null;
  title: string;
  /** null when the kits table can't be read (e.g. migration not applied yet). */
  price_zar: number | null;
  on_sale: boolean;
};

/**
 * Every kit with its page copy and its price/on-sale flag from the database.
 * If the database can't be read, the pages still render as "coming soon"
 * with no price and no Buy button rather than erroring.
 */
export const getKits = cache(async (): Promise<KitListing[]> => {
  const supabase = await createClient();
  const { data, error } = await supabase.from("kits").select("id, slug, title, price_zar, on_sale, sort_order").order("sort_order");
  if (error) console.error("[getKits]", error);
  const rows = new Map((data ?? []).map((r) => [r.slug, r]));
  return KITS.map((copy) => {
    const row = rows.get(copy.slug);
    return {
      ...copy,
      id: row?.id ?? null,
      title: row?.title ?? copy.shortName,
      price_zar: row?.price_zar ?? null,
      on_sale: row?.on_sale ?? false,
    };
  }).sort((a, b) => (rows.get(a.slug)?.sort_order ?? 999) - (rows.get(b.slug)?.sort_order ?? 999));
});

export const getKit = cache(async (slug: string): Promise<KitListing | null> => {
  if (!getKitCopy(slug)) return null;
  const kits = await getKits();
  return kits.find((k) => k.slug === slug) ?? null;
});

/** Kits the signed-in user has bought, newest first. */
export const getMyKits = cache(async () => {
  const user = await getUser();
  if (!user) return [];
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("kit_purchases")
    .select("kit_id, purchased_at, kits(slug, title)")
    .eq("user_id", user.id)
    .order("purchased_at", { ascending: false });
  if (error) {
    console.error("[getMyKits]", error);
    return [];
  }
  return (data ?? []).flatMap((p) => {
    const kit = p.kits as { slug: string; title: string } | null;
    return kit ? [{ slug: kit.slug, title: kit.title, purchasedAt: p.purchased_at }] : [];
  });
});
