---
type: enum
name: swFeatureFillSurfaceOptions_e
description: Feature fill surface options. Bitmask.
member_count: 5
docset: swconst
categories:
  - constants
used_by: []
---

# swFeatureFillSurfaceOptions_e

Feature fill surface options. Bitmask.

## Values

| Member | Value | Description |
|---|---|---|
| `swMergeResult` | 4 | Corresponds to IFillSurfaceFeatureData::Merge |
| `swOptimizeSurface` | 1 | Optimize surface |
| `swReverseDirection` | 8 | Corresponds to IFillSurfaceFeatureData::ReverseDirection |
| `swReverseSurface` | 16 | Corresponds to IFillSurfaceFeatureData::ReverseSurface |
| `swTryToFormSolid` | 2 | Corresponds to IFillSurfaceFeatureData::TryToFormSolid |