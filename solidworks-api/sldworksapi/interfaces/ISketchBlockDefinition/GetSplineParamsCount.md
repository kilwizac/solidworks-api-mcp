---
type: method
interface: ISketchBlockDefinition
member: GetSplineParamsCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP2
categories: [sketches]
---

# ISketchBlockDefinition.GetSplineParamsCount

Gets the number of splines in the sketch block definition and the size of array required to hold the data for the parameters of these splines.

## Signature

```csharp
System.Int32 GetSplineParamsCount(ref System.Int32 ArraySize)
```

The help page gives `ArraySize` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `ArraySize` (System.Int32): Size of the array needed to hold the spline parameters data

## Return Value

Number of splines in this sketch block definition

## Remarks

The ArraySize value is intended to be used as the input ArraySize argument to ISketchBlockDefinition::IGetSplineParams.

## Availability

SOLIDWORKS 2007 SP2, Revision Number 15.2

## See Also

- `ISketchBlockDefinition.IGetSplineParams`
- `ISketchBlockDefinition.GetSplineParams`
- `ISketchBlockDefinition.GetSplineCount`
- `ISketchBlockDefinition.GetSplineInterpolateCount`
- `ISketchBlockDefinition.GetSplines2`
- `ISketchBlockDefinition.GetSplinesInterpolate`
- `ISketchBlockDefinition.IGetSplines2`
- `ISketchBlockDefinition.IGetSplinesInterpolate`
