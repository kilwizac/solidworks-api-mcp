---
type: method
interface: IStructuralMemberFeatureData
member: IGetPathSegments
returns: SketchSegment
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IStructuralMemberFeatureData.IGetPathSegments

Gets the path segments used to create this structural member.

## Signature

```csharp
SketchSegment IGetPathSegments(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of path segments

## Return Value

- in-process, unmanaged C++: Pointer to an array of sketch segments

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call IStructuralMemberFeatureData::GetPathSegmentsCount before calling this method to get the value for Count.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IStructuralMemberFeatureData.PathSegments`
- `IStructuralMemberFeatureData.ISetPathSegments`
- `IStructuralMemberFeatureData.GetPathSegmentsCount`
- `IStructuralMemberFeatureData.GetPathSegmentAt`
