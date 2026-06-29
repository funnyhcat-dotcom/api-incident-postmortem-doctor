# api-incident-postmortem-doctor

A zero-dependency CLI that audits incident postmortems so outages produce useful learning instead of vague notes.

It checks summary, UTC timeline, quantified impact, detection, root cause, mitigation, customer communication, what went well/wrong, action items with owners and due dates, prevention, blameless language, severity/SLO review, templates, and ownership.

## Quick start

```bash
npx api-incident-postmortem-doctor docs/postmortem.md
```

## Checks

- incident summary and severity
- timestamped UTC timeline
- customer/business/service impact
- detection, alerts, dashboards, gaps
- root cause, triggers, contributing factors
- mitigation, rollback, fix, resolution
- customer/status/support communication
- what went well
- what went wrong
- action items with owner and due date
- prevention, guardrails, tests, automation, runbooks
- blameless/systemic language
- severity, SLA/SLO, error budget review
- reusable template/examples
- incident commander/SRE ownership

## CI

```bash
api-incident-postmortem-doctor docs/postmortem.md --min-score 85
```

## License

MIT
