---
type: method
interface: IStructuralMemberFeatureData
member: ISetPathSegments
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IStructuralMemberFeatureData.ISetPathSegments

Sets the path segments to use to create this structural member.

## Signature

```csharp
void ISetPathSegments(System.Int32 Count, ref SketchSegment SegArr)
```

## Parameters

- `Count` (System.Int32): Number of path segments
- `SegArr` (SketchSegment):

  - in-process, unmanaged C++: Pointer to an array of sketch segments

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IStructuralMemberFeatureData.GetPathSegmentAt`
- `IStructuralMemberFeatureData.GetPathSegmentsCount`
- `IStructuralMemberFeatureData.IGetPathSegments`
- `IStructuralMemberFeatureData.PathSegments`
