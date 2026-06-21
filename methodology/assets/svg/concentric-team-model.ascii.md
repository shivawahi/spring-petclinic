---
title: The Layered Team Model
renders_to: concentric-team-model.svg
---

ASCII art source for `concentric-team-model.svg`.
Shows the primary Client → Principal Team relationship at top,
with Extended Team and Continuous Layer as governed support layers below.

```text
┌────────────────────────────────────────────────────┐
│                CLIENT / STAKEHOLDERS               │
│           (workshops, sign-off, ROI review)        │
└──────────────────────┬─────────────────────────────┘
                       │
                       ▼
┌────────────────────────────────────────────────────┐
│                PRINCIPAL TEAM (Core)               │
│         3 Principals — configured per engagement   │
│                                                    │
│  Direction · Acceptance · Client relationship      │
│  Governance · ROI capture · Artifact sign-off      │
│                                                    │
│  Always present. Cannot be replaced or bypassed.   │
│  Cadence: episodic (Build Cycles)                  │
└──────────────────────┬─────────────────────────────┘
                       │
                    governs
                       │
            ┌──────────┴──────────┐
            │                     │
            ▼                     ▼
┌───────────────────────┐ ┌───────────────────────────┐
│   EXTENDED TEAM       │ │   CONTINUOUS LAYER        │
│   (Optional)          │ │   (Optional)              │
│                       │ │                           │
│ Additional   Agent    │ │ Technical ops             │
│ humans       ext.     │ │  CI/CD       Dependency   │
│                       │ │  pipelines   monitoring   │
│ Developers   Code     │ │  Security    Uptime       │
│ Specialists  review   │ │  scanning    monitoring   │
│ (QA, etc.)   Test gen │ │  Regression  Data quality │
│ Analysts     Docs     │ │  testing     checks       │
│ Operations            │ │                           │
│                       │ │ Governance ops            │
│ task-driven           │ │  (scales w/ engagement)   │
│                       │ │  LCM / PDM   Account     │
│ ↑ proposes to         │ │  status      health      │
│   Principal Team      │ │  reporting   review      │
│                       │ │                           │
│                       │ │ continuous, policy-driven │
│                       │ │                           │
│                       │ │ ↑ reports to              │
│                       │ │   Principal Team          │
└───────────────────────┘ └───────────────────────────┘
```

**Client ↔ Principal Team is the primary relationship.** The Extended Team
and Continuous Layer are governed support layers — they propose and report
upward, never bypass the Principal Team.
