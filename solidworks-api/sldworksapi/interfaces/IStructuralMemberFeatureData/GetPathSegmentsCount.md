---
type: method
interface: IStructuralMemberFeatureData
member: GetPathSegmentsCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IStructuralMemberFeatureData.GetPathSegmentsCount

Gets the number of path segments for this structural member.

## Signature

```csharp
System.Int32 GetPathSegmentsCount()
```

## Return Value

Number of path segments

## Remarks

Call this method before calling IStructuralMemberFeatureData::IGetPathSegments to get the size of the array for that method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IStructuralMemberFeatureData.PathSegments`
- `IStructuralMemberFeatureData.ISetPathSegments`
- `IStructuralMemberFeatureData.GetPathSegmentAt`
