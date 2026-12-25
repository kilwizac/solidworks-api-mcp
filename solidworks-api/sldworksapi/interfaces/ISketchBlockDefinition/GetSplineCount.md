---
type: method
interface: ISketchBlockDefinition
member: GetSplineCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
---

# ISketchBlockDefinition.GetSplineCount

Gets the number of splines in this block definition.

## Signature

```csharp
System.Int32 GetSplineCount(ref System.Int32 PointCount)
```

The help page gives `PointCount` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `PointCount` (System.Int32): Number of points (see Remarks)

## Return Value

Number of splines in the block definition

## Remarks

Call this method before calling ISketchBlockDefiniton::IGetSplines2. PointCount is the value use to determine the size of the array for this method.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ISketchBlockDefinition.GetSplines2`
- `ISketchBlockDefinition.GetSplineInterpolateCount`
- `ISketchBlockDefinition.GetSplineParams`
- `ISketchBlockDefinition.GetSplineParamsCount`
- `ISketchBlockDefinition.GetSplinesInterpolate`
- `ISketchBlockDefinition.IGetSplineParams`
- `ISketchBlockDefinition.IGetSplinesInterpolate`
