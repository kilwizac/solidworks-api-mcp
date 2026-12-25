---
type: method
interface: ISketch
member: GetSketchContourCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [sketches]
---

# ISketch.GetSketchContourCount

Gets the number of sketch contours in this sketch.

## Signature

```csharp
System.Int32 GetSketchContourCount()
```

## Return Value

Number of sketch contours

## Remarks

Call this method before calling ISketch::IGetSketchContours to get the size of the array for that method.

This method works even if the sketch is suppressed.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `ISketch.GetSketchContours`
