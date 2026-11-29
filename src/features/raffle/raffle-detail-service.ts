import "server-only";

import { cache } from "react";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import type { Database } from "@/lib/supabase/database.types";
import { shippingCountrySchema, shippingMoneySchema } from "./raffle-shipping";
import { getRaffleWindowPhase } from "./raffle-window";

const raffleRowSchema = z.object({
  id: z.string().uuid(),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().trim().min(1).max(180),
  summary: z.string().nullable(),
  rules_summary: z.string().nullable(),
  status: z.enum([
    "DRAFT",
    "SCHEDULED",
    "OPEN",
    "CLOSED",
    "DRAWING",
    "DRAWN",
    "PAYMENT_PENDING",
    "FULFILLING",
    "COMPLETED",
    "CANCELLED",
  ]),
  rules_version: z.string().trim().min(1).max(64),
  opens_at: z.string().datetime({ offset: true }).nullable(),
  closes_at: z.string().datetime({ offset: true }).nullable(),
  published_at: z.string().datetime({ offset: true }),
  product_id: z.string().uuid().nullable(),
});

export type PublicRaffleDetail = Readonly<{
  id: string;
  slug: string;
  title: string;
  summary: string | null;
  rulesSummary: string | null;
  status: z.infer<typeof raffleRowSchema>["status"];
  rulesVersion: string;
  opensAt: string | null;
  closesAt: string | null;
  publishedAt: string;
  productId: string | null;
  shippingRates?: Record<string, number>;
  presentationTimeZone: "Asia/Ho_Chi_Minh";
  evaluatedAt: number;
}>;

function getPublicRaffleConfig(
  environment: Readonly<Record<string, string | undefined>> = process.env,
): Readonly<{ url: string; key: string }> | null {
  if (environment.COMMERCE_RAFFLE_DETAIL_ENABLED?.trim().toLowerCase() !== "true") return null;

  const url = environment.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = (
    environment.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? environment.NEXT_PUBLIC_SUPABASE_ANON_KEY
  )?.trim();
  if (!url || !key) return null;

  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:" || parsed.username || parsed.password || parsed.pathname !== "/") {
      return null;
    }
  } catch {
    return null;
  }

  return { url, key };
}
export const getPublishedRaffleBySlug = cache(async (slug: string): Promise<PublicRaffleDetail | null> => {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 120) return null;

  const config = getPublicRaffleConfig();
  if (!config) return null;

  const client = createClient<Database>(config.url, config.key, {
    auth: { autoRefreshToken: false, detectSessionInUrl: false, persistSession: false },
    global: { fetch: (input, init) => fetch(input, { ...init, cache: "no-store" }) },
  });

  const { data, error } = await client
    .from("raffles")
    .select(
      "id,slug,title,summary,rules_summary,status,rules_version,opens_at,closes_at,published_at,product_id",
    )
    .eq("slug", slug)
    .eq("is_published", true)
    .eq("is_test", false)
    .neq("status", "DRAFT")
    .lte("published_at", new Date().toISOString())
    .maybeSingle();

  if (error || !data) return null;
  const parsed = raffleRowSchema.safeParse(data);
  if (!parsed.success) return null;

  const row = parsed.data;
  let shippingRates: PublicRaffleDetail["shippingRates"];
  if (isRaffleEntryPresentationEnabled() && row.status === "OPEN" &&
    getRaffleWindowPhase(row.opens_at, row.closes_at, Date.now()) === "during") {
    const { data: rates } = await client.from("raffle_shipping_rates")
      .select("country_code,customer_minor").eq("raffle_id", row.id);
    const result = z.array(z.object({
      country_code: shippingCountrySchema, customer_minor: shippingMoneySchema,
    })).safeParse(rates);
    if (result.success && result.data.length > 0) {
      shippingRates = Object.fromEntries(result.data.map(rate => [rate.country_code, rate.customer_minor]));
    }
  }

  return {
    ...(shippingRates ? { shippingRates } : {}),
    id: row.id,
    slug: row.slug,
    title: row.title,
    summary: row.summary,
    rulesSummary: row.rules_summary,
    status: row.status,
    rulesVersion: row.rules_version,
    opensAt: row.opens_at,
    closesAt: row.closes_at,
    publishedAt: row.published_at,
    productId: row.product_id,
    presentationTimeZone: "Asia/Ho_Chi_Minh",
    evaluatedAt: Date.now(),
  };
});

export function isRaffleEntryPresentationEnabled(
  environment: Readonly<Record<string, string | undefined>> = process.env,
): boolean {
  return (
    environment.COMMERCE_RAFFLE_ENTRY_ENABLED?.trim().toLowerCase() === "true" &&
    Boolean(environment.NEXT_PUBLIC_CLOUDFLARE_TURNSTILE_SITE_KEY?.trim())
  );
}
