---
type: method
interface: ISurfacePlanarFeatureData
member: ISetBoundingEntities
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features]
---

# ISurfacePlanarFeatureData.ISetBoundingEntities

Sets the bounding entities for this planar surface feature.

## Signature

```csharp
System.Object ISetBoundingEntities(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of bounding entities

## Return Value

- in-process, unmanaged C++: Pointer to an array of bounding entities of size Count

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## See Also

- `ISurfacePlanarFeatureData.GetBoundingEntitiesCount`
- `ISurfacePlanarFeatureData.IGetBoundingEntities`
- `ISurfacePlanarFeatureData.BoundingEntities`
