---
type: method
interface: ISketch
member: GetContourEdgeCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [geometry, sketches]
---

# ISketch.GetContourEdgeCount

Gets the number of edges for this sketch contour.

## Signature

```csharp
System.Int32 GetContourEdgeCount()
```

## Return Value

Number of edges

## Remarks

If the sketch contour is not closed or contains interior non-construction elements, this method returns 0.

Call this method before calling ISketch::IGetContourEdges to get the size of the array for that method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ISketch.GetContourEdges`
