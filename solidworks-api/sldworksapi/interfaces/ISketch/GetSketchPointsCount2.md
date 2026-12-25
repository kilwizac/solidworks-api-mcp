---
type: method
interface: ISketch
member: GetSketchPointsCount2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2006 SP2
categories: [sketches]
---

# ISketch.GetSketchPointsCount2

Gets the number of sketch points in this sketch.

## Signature

```csharp
System.Int32 GetSketchPointsCount2()
```

## Return Value

Number of sketch points in this sketch

## Remarks

Call this method before calling ISketch::IGetSketchPoints2 to get the size of the array for that method.

## Availability

SOLIDWORKS 2006 SP2, Revision Number 14.2

## Examples

- [Get Spline Points (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline_Points_Example_CPlusPlus_COM.htm)

## See Also

- `ISketch.GetSketchPoints2`
