# Bolt's Journal

## 2024-05-23 - Static Data Re-allocation
**Learning:** Returning a new object literal for static data in a high-frequency function creates unnecessary GC pressure.
**Action:** Lazy-initialize and cache static data structures (singleton/memoization) when the data is immutable and shared.
