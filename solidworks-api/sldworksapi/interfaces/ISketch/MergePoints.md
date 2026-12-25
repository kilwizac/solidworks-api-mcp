---
type: method
interface: ISketch
member: MergePoints
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [sketches]
---

# ISketch.MergePoints

Merges sketch points within a specified distance.

## Signature

```csharp
System.Boolean MergePoints(System.Double Distance)
```

## Parameters

- `Distance` (System.Double): Distance at which points are considered coincident

## Return Value

True if successful, false if not

## Remarks

This method requires that only one open contour exists in the sketch. To specify a distance below which points are automatically merged while creating the segments, use ISketchRelationManager::AddRelation or ISketchRelationManager::IAddRelation and swConstraintType_COINCIDENT.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `ISketch.IGetSketchPoints2`
- `ISketch.GetSketchPoints2`
- `ISketchPoint`
