-- The daily feedback report was removed on 2 December 2026. Drop the read-only
-- view it used (migration 0008) so the feedback_reader role can no longer read
-- feedback text through it. The feedback_reader role itself was created by hand
-- in Neon and is not managed here; the site owner removes it there.
DROP VIEW IF EXISTS public.feedback_digest;
