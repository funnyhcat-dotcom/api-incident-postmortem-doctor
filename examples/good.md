# Incident Postmortem: Checkout API Elevated 500s

## Summary
SEV2 incident: Checkout API returned elevated 500s for payment confirmation. What happened: a schema migration caused worker retries to fail and queue latency to rise.

## Timeline UTC
- 10:02 UTC detected by error-rate alert and dashboard.
- 10:05 UTC incident commander paged SRE and Checkout owner.
- 10:12 UTC mitigation started by pausing deploy and rolling back worker release.
- 10:24 UTC error rate returned below 1%.
- 10:35 UTC resolved after queue drained and smoke tests passed.

## Impact
Customer impact: 12,400 requests failed, 3.8% checkout error rate, p95 latency 4.2s, 28 minutes downtime for a subset of payment confirmations, SLA/SLO error budget burn of 6%, and estimated revenue delay of $18k.

## Detection
Detected by checkout 500 alert, queue lag monitor, and SLO burn-rate page. Detection gap: alert did not include migration ID.

## Root Cause
Root cause: the migration changed a nullable column used by the worker. Trigger was a deploy that assumed backward compatibility. Contributing factors: missing contract test, no canary for worker schema, and insufficient runbook coverage.

## Mitigation and Resolution
Mitigation used rollback of the worker release, queue pause, and database compatibility patch. Resolution completed after restore of worker compatibility, smoke test, health check, and queue drain.

## Communication
Customer communication happened through status page updates, support macros, and external notification to affected enterprise customers.

## What Went Well
What went well: on-call escalated quickly, rollback was safe, dashboards showed error rate and queue lag clearly.

## What Went Wrong
What went wrong: migration review missed backward compatibility, alert context was incomplete, and canary did not cover the worker path.

## Action Items
| Action item | Owner | Due date |
|---|---|---|
| Add contract test for worker schema | Checkout Platform | 2026-07-05 |
| Add migration ID to alerts | SRE | 2026-07-08 |
| Update deployment runbook | Incident Commander | 2026-07-10 |

## Prevention and Review
Prevention: add guardrail test, schema compatibility automation, canary worker, and runbook update. This is a blameless postmortem focused on systemic learning and psychological safety. Severity review confirms SEV2, SLO impact, SLA review, and error budget impact.

```md
## Template
- Incident summary
- UTC timeline
- Customer impact
- Root cause
- Action items with owner and due date
```

Owner: Incident Commander and SRE Platform. Postmortem review cadence: quarterly trend review.
