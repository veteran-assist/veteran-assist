-- Daily page-load counts. One row per page per day (Sydney date). Only the page
-- path, the day and a number are stored: no IP address, no scrambled code, no
-- browser details, no referrer and no cookie. Rows older than the retention
-- period in src/lib/page-count.ts are deleted by the app when counts are saved.
create table if not exists page_counts (
  day date not null,
  path text not null,
  views integer not null default 0,
  primary key (day, path)
);
