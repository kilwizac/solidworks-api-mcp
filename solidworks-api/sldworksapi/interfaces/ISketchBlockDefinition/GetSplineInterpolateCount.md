---
type: method
interface: ISketchBlockDefinition
member: GetSplineInterpolateCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP2
categories: [sketches]
---

# ISketchBlockDefinition.GetSplineInterpolateCount

Gets the number of splines in the sketch block definition and the size of array required to hold the data for the interpolation of these splines.

## Signature

```csharp
System.Int32 GetSplineInterpolateCount(ref System.Int32 ArraySize)
```

The help page gives `ArraySize` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `ArraySize` (System.Int32): Size of the array needed to hold the spline interpolation data information

## Return Value

Number of splines in this sketch block definition

## Remarks

The ArraySize value is intended to be used as the input ArraySize argument to ISketchBlockDefinition::IGetSplinesInterpolate.

## Availability

SOLIDWORKS 2007 SP2, Revision Number 15.2

## See Also

- `ISketchBlockDefinition.GetSplineCount`
- `ISketchBlockDefinition.GetSplineParams`
- `ISketchBlockDefinition.GetSplineParamsCount`
- `ISketchBlockDefinition.GetSplines2`
- `ISketchBlockDefinition.GetSplinesInterpolate`
- `ISketchBlockDefinition.IGetSplineParams`
- `ISketchBlockDefinition.IGetSplines2`
