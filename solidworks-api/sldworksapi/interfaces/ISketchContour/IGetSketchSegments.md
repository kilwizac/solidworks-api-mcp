---
type: method
interface: ISketchContour
member: IGetSketchSegments
returns: SketchSegment
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [sketches]
---

# ISketchContour.IGetSketchSegments

Gets the sketch segments for this sketch contour.

## Signature

```csharp
SketchSegment IGetSketchSegments(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of sketch segments

## Return Value

- in-process, unmanaged C++: Pointer to an array of sketch segments

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call ISketchContour::GetSketchSegmentsCount to get the value for Count.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `ISketchContour.GetSketchSegments`
