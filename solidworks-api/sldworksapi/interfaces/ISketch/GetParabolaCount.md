---
type: method
interface: ISketch
member: GetParabolaCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [sketches]
---

# ISketch.GetParabolaCount

Gets the number of parabolas in the sketch.

## Signature

```csharp
System.Int32 GetParabolaCount()
```

## Return Value

Number of parabolas in the sketch

## Remarks

Call this method before calling ISketch::IGetParabolas2 to determine the size of the array for that method.

## Examples

- [Get Parabolas in Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Parabolas_in_Sketch_Example_VB.htm)
- [Get Polylines Information (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Polylines_Information_Example_VB.htm)

## See Also

- `ISketch.GetParabolas2`
- `ISketchParabola`
