---
type: method
interface: IStructuralMemberGroup
member: IGetSegments
returns: SketchSegment
docset: sldworksapi
deprecated: false
since_version: 2009 SP5
categories: [features]
---

# IStructuralMemberGroup.IGetSegments

Gets the sketch segments in this structural-member group.

## Signature

```csharp
SketchSegment IGetSegments(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of sketch segments

## Return Value

- in-process, unmanaged C++: Pointer to an array of sketch segments

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before using this method, call IStructuralMemberGroup::GetSegmentsCount to populate the Count parameter.

## Availability

SOLIDWORKS 2009 SP5, Revision Number 17.5

## See Also

- `IStructuralMemberGroup.ISetSegments`
- `IStructuralMemberGroup.Segments`
