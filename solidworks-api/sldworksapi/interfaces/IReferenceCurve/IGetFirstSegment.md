---
type: method
interface: IReferenceCurve
member: IGetFirstSegment
returns: Edge
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [features]
---

# IReferenceCurve.IGetFirstSegment

Gets the first curve segment in a reference curve feature.

## Signature

```csharp
Edge IGetFirstSegment()
```

## Return Value

First edge for the segment

## Remarks

Because edges returned by this method are not selectable; you should not call any Select methods to get them. Select methods return NULL for any returned edges.

## See Also

- `IReferenceCurve.GetFirstSegment`
- `IReferenceCurve.GetSegmentCount`
- `IReferenceCurve.GetNextSegment`
- `IReferenceCurve.IGetNextSegment`
- `IReferenceCurve.GetSegments`
- `IReferenceCurve.IGetSegments`
