---
type: enum
name: swFeatureFillSurfaceOptions_e
docset: swconst
member_count: 5
categories: [constants]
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

## Remarks

Some options might not work because the topology of the surface fill to be created might not permit them. In these cases, the options are ignored.
