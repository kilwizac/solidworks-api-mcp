---
type: method
interface: IIntersectFeatureData
member: GetIntersections
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features]
---

# IIntersectFeatureData.GetIntersections

Gets the intersect regions in this intersect feature.

## Signature

```csharp
System.Object GetIntersections(out System.Object Excluded)
```

## Parameters

- `Excluded` (System.Object): Array of booleans; true indicates that the corresponding intersect region in the array of returned intersect regions is excluded from this intersect feature

## Return Value

Array of intersect regions

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `IIntersectFeatureData.SetIntersections`
- `IIntersectFeatureData.GetIntersectionsCount`
