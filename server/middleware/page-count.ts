/**
 * Daily page-load count. See src/lib/page-count.ts for what is counted and stored.
 * Counting never blocks or breaks a page: any failure is dropped silently.
 */
import { getSql } from "../../src/lib/db";
import {
  FLUSH_AFTER_HITS,
  FLUSH_AFTER_MS,
  PAGE_COUNT_RETENTION_MONTHS,
  normalisePath,
  shouldCount,
  sydneyDay,
} from "../../src/lib/page-count";
import { sitePaths } from "../utils/site-urls";

const PUBLIC_HOST = "veteranassist.au";
const KNOWN = new Set(sitePaths());

const state = globalThis as typeof globalThis & {
  __pageCounts__?: { buffer: Map<string, number>; pending: number; lastFlush: number };
};
const counts = (state.__pageCounts__ ??= { buffer: new Map(), pending: 0, lastFlush: Date.now() });

function allowedHost(host: string): boolean {
  return host === PUBLIC_HOST || process.env.NODE_ENV !== "production";
}

interface CountEvent {
  url?: URL;
  req?: { method?: string; headers?: { get(name: string): string | null } };
  waitUntil?: (promise: Promise<unknown>) => void;
}

async function flush(): Promise<void> {
  if (counts.buffer.size === 0) return;
  const batch = [...counts.buffer.entries()];
  counts.buffer.clear();
  counts.pending = 0;
  counts.lastFlush = Date.now();
  const values: string[] = [];
  const params: unknown[] = [];
  for (const [key, views] of batch) {
    const [day, path] = key.split("|");
    const i = params.length;
    values.push(`($${i + 1}::date, $${i + 2}, $${i + 3})`);
    params.push(day, path, views);
  }
  const sql = await getSql();
  await sql.query(
    `insert into page_counts (day, path, views) values ${values.join(", ")}
     on conflict (day, path) do update set views = page_counts.views + excluded.views`,
    params,
  );
  await sql.query("delete from page_counts where day < current_date - ($1 || ' months')::interval", [
    String(PAGE_COUNT_RETENTION_MONTHS),
  ]);
}

export default async function pageCountMiddleware(
  event: CountEvent | null | undefined,
  next: () => Promise<unknown>,
) {
  try {
    const headers = event?.req?.headers;
    const host = (headers?.get("x-forwarded-host") ?? headers?.get("host") ?? event?.url?.host ?? "")
      .split(",")[0]
      .trim()
      .toLowerCase()
      .replace(/:\d+$/, "");
    const path = event?.url?.pathname ?? "";
    if (
      shouldCount(
        {
          method: event?.req?.method ?? "GET",
          path,
          host,
          userAgent: headers?.get("user-agent") ?? null,
          purpose: headers?.get("sec-purpose") ?? headers?.get("purpose") ?? null,
          accept: headers?.get("accept") ?? null,
        },
        KNOWN,
        allowedHost,
      )
    ) {
      const key = `${sydneyDay(new Date())}|${normalisePath(path)}`;
      counts.buffer.set(key, (counts.buffer.get(key) ?? 0) + 1);
      counts.pending += 1;
      const due = counts.pending >= FLUSH_AFTER_HITS || Date.now() - counts.lastFlush >= FLUSH_AFTER_MS;
      if (due) {
        const saving = flush().catch(() => undefined);
        if (typeof event?.waitUntil === "function") event.waitUntil(saving);
        else await saving;
      }
    }
  } catch {
    // Counting must never affect the page.
  }
  return next();
}
