---
title: Extension Adapter Pattern
renders_to: extension-adapter-pattern.svg
---

ASCII art source for `extension-adapter-pattern.svg`.
Shows how the AIRE Compatibility Contract is expressed through
framework-native adapters (BMAD, SpecKit, and nWave).

```text
┌──────────────────────────────────────────────────────────────────────┐
│                    AIRE Compatibility Contract                      │
│                  (5 requirements — this document)                   │
└──────────────────────────────┬───────────────────────────────────────┘
                               │
                    expressed through
                               │
              ┌────────────────┼────────────────┐
              │                │                │
              ▼                ▼                ▼
┌─────────────────────┐ ┌─────────────────────┐ ┌─────────────────────┐
│   BMAD Adapter      │ │   nWave Adapter     │ │   SpecKit Adapter   │
│                     │ │                     │ │                     │
│ config.yaml         │ │ des-config.json     │ │ Constitution        │
│ .customize.yaml     │ │ hooks.json          │ │ Extension hooks     │
│ Workflow gates      │ │ Plugin registry     │ │ Preset templates    │
│                     │ │                     │ │                     │
│ Framework's own     │ │ Framework's own     │ │ Framework's own     │
│ enforcement         │ │ enforcement         │ │ enforcement         │
└─────────────────────┘ └─────────────────────┘ └─────────────────────┘
```

**The contract is the invariant. The adapter is the variable.** Any framework
with a governance mechanism (constitution, config, policy files, hook system)
can implement an AIRE adapter using this pattern.
