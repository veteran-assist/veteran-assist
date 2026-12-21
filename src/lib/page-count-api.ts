import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { DB_DOWN_MESSAGE, getSql } from "@/lib/db";
import { checkReviewCode } from "@/lib/review-code";

export type PageCountDay = { day: string; views: number };
export type PageCountPath = { path: string; views: number };

/** Keeper only: page-load totals for the last 30 days, by day and by page. */
export const listPageCounts = createServerFn({ method: "POST" })
  .validator((input: unknown) => {
    const parsed = z.object({ code: z.string().max(500).optional() }).safeParse(input);
    return { code: parsed.success ? (parsed.data.code ?? "").trim() : "" };
  })
  .handler(async ({ data }) => {
    const gate = await checkReviewCode(data.code);
    if (gate) return { ok: false as const, error: gate };
    try {
      const sql = await getSql();
      const days = await sql<PageCountDay>`
        select day::text as day, sum(views)::int as views
        from page_counts
        where day >= (now() at time zone 'Australia/Sydney')::date - 29
        group by day
        order by day desc
      `;
      const pages = await sql<PageCountPath>`
        select path, sum(views)::int as views
        from page_counts
        where day >= (now() at time zone 'Australia/Sydney')::date - 29
        group by path
        order by views desc, path
        limit 25
      `;
      return {
        ok: true as const,
        days: days.map((d) => ({ day: d.day, views: Number(d.views) })),
        pages: pages.map((p) => ({ path: p.path, views: Number(p.views) })),
      };
    } catch (err) {
      console.error("[page-count] list failed:", err instanceof Error ? err.message : "unknown");
      return { ok: false as const, error: DB_DOWN_MESSAGE };
    }
  });
