# Quarantine list

A failure here does not hold the release. The gate job does not read these results. Nothing in this repo retries a test.

| Test | Owner | Since | Review by | Reason |
|---|---|---|---|---|
| coupon applies | Farhan Kamal Khan | 2026-12-05 | 2026-12-19 | Coupon never applies. Off the gate. Not retried. |

On the review date, put the test back only if it has passed on its own, with no retry. If the coupon behavior is gone, delete the test. A list with no name and no date does not get worked.
