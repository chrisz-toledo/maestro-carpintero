## 2026-03-29 - Shared Mutable State Anti-Pattern
**Learning:** Avoid using lazy-initialized singletons that return mutable objects (like `Plan`) in static plan generators (e.g., `src/engine/plans`). Returning a shared, mutable object introduces a highly risky shared-mutable-state pattern and is considered a premature optimization on a cold path.
**Action:** Do not attempt to optimize static generator functions by reusing mutable objects via lazy initialization. Prioritize immutability and architectural safety over cold-path micro-optimizations.
