---
type: method
interface: ISketchContour
member: GetSketchSegmentsCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [sketches]
---

# ISketchContour.GetSketchSegmentsCount

Gets the number of sketch segments for this sketch contour.

## Signature

```csharp
System.Int32 GetSketchSegmentsCount()
```

## Return Value

Number of sketch segments

## Remarks

Call this method before calling ISketchContour::IGetSketchSegments to get the size of the array for that method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `ISketchContour.GetSketchSegments`
