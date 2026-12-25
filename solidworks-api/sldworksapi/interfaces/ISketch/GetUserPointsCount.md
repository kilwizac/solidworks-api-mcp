---
type: method
interface: ISketch
member: GetUserPointsCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [sketches, ui]
---

# ISketch.GetUserPointsCount

Gets the number of user points in the sketch.

## Signature

```csharp
System.Int32 GetUserPointsCount()
```

## Return Value

Number of user points in the sketch

## Remarks

Call this method before calling ISketch::IGetUserPoints2 to get the size of the array for that method.

## Examples

- [Get Polylines Information (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Polylines_Information_Example_VB.htm)

## See Also

- `ISketch.IGetUserPoints2`
- `ISketch.GetUserPoints2`
