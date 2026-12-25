---
type: method
interface: IReferenceCurve
member: IGetNextSegment
returns: Edge
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [features]
---

# IReferenceCurve.IGetNextSegment

Gets the next curve segment in the reference curve feature.

## Signature

```csharp
Edge IGetNextSegment()
```

## Return Value

Next edge for the segment

## Remarks

Because edges returned by this method are not selectable; you should not call any Select methods to get them. Select methods return NULL for any returned edges.

## See Also

- `IReferenceCurve.GetNextSegment`
- `IReferenceCurve.GetFirstSegment`
- `IReferenceCurve.IGetFirstSegment`
- `IReferenceCurve.GetSegmentCount`
- `IReferenceCurve.IGetSegments`
- `IReferenceCurve.GetSegments`
