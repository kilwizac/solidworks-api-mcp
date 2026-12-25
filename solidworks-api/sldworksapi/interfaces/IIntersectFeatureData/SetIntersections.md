---
type: method
interface: IIntersectFeatureData
member: SetIntersections
returns: void
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features]
---

# IIntersectFeatureData.SetIntersections

Specifies which of the intersect regions to exclude from this intersect feature.

## Signature

```csharp
void SetIntersections(System.Object Intersections)
```

## Parameters

- `Intersections` (System.Object): Array of booleans; true indicates to exclude the corresponding intersect region in the array of intersect regions returned by IIntersectFeatureData::GetIntersections

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0
