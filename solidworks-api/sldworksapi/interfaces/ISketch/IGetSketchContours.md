---
type: method
interface: ISketch
member: IGetSketchContours
returns: SketchContour
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [sketches]
---

# ISketch.IGetSketchContours

Gets the sketch contours in this sketch.

## Signature

```csharp
SketchContour IGetSketchContours(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of sketch contours

## Return Value

- in-process, unmanaged C++: Pointer to an array of sketch contours

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call ISketch::GetSketchContourCount before calling this method to get Count.

This method works even if the sketch is suppressed.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `ISketch.GetSketchContours`
