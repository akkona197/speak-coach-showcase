-- One round trip before every model call.
-- Simplified excerpt from the Speak Coach API (Postgres). A single query returns everything the
-- handler needs to decide whether the call may run: the caller's usage today, the shared usage of
-- all free accounts, the caller's profile, and whether the account exists.
--
-- "Today" is the calendar day in Vietnam, not UTC.
-- Background review calls are counted separately: they are free for the learner, but may never
-- exceed the number of spoken turns, so they cannot be used to bypass the limit.

WITH d AS (
  SELECT (date_trunc('day', now() AT TIME ZONE 'Asia/Ho_Chi_Minh') AT TIME ZONE 'Asia/Ho_Chi_Minh') AS t0
)
SELECT
  (SELECT count(*) FROM usage, d WHERE "user" = $1 AND at >= d.t0 AND task <> 'review')::int AS used,
  (SELECT count(*) FROM usage, d WHERE "user" = $1 AND at >= d.t0 AND task =  'review')::int AS reviews,
  (SELECT count(*) FROM usage, d WHERE plan = 'free' AND at >= d.t0 AND task <> 'review')::int AS all_free,
  (SELECT data FROM profiles WHERE "user" = $1) AS profile,
  EXISTS (SELECT 1 FROM users WHERE "user" = $1) AS is_user;

-- Decision in the handler:
--   task = 'review'  -> allowed only while reviews < used
--   otherwise        -> allowed only while used < daily limit for the caller's plan
--   free plan        -> also requires all_free < shared daily cap
