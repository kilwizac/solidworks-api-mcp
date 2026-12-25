---
type: method
interface: ISketch
member: GetEllipseCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [sketches]
---

# ISketch.GetEllipseCount

Gets the number of ellipses in the sketch.

## Signature

```csharp
System.Int32 GetEllipseCount()
```

## Return Value

Number of ellipses in the sketch

## Remarks

Call this method before calling ISketch::GetEllipses3 to determine the size of the array for that method.

## Examples

- [Get Polylines Information (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Polylines_Information_Example_VB.htm)

## See Also

- `ISketch.GetEllipses3`
