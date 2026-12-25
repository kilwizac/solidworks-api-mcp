---
type: method
interface: ISketch
member: IGetSketchPoints2
returns: SketchPoint
docset: sldworksapi
deprecated: false
since_version: 2006 SP2
categories: [sketches]
---

# ISketch.IGetSketchPoints2

Gets the sketch points in this sketch.

## Signature

```csharp
SketchPoint IGetSketchPoints2(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of sketch points in this sketch

## Return Value

- in-process, unmanaged C++: Pointer to an array of sketch points in this sketch

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call ISketch::GetSketchPointsCount2 before calling this method to get the number of sketch points in this sketch.

## Availability

SOLIDWORKS 2006 SP2, Revision Number 14.2

## See Also

- `ISketch.GetSketchPoints2`
- `ISketch.GetUserPoints2`
- `ISketch.GetUserPointsCount`
- `ISketch.IGetUserPoints2`
- `ISketch.IEnumSketchPoints`
- `ISketchPoint`
- `ISketch.MergePoints`
