---
type: method
interface: ISurface
member: IFindMinimumRadius
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents]
---

# ISurface.IFindMinimumRadius

Gets the minimum radius of curvature for the selected surface.

## Signature

```csharp
System.Boolean IFindMinimumRadius(ref System.Double UBound, ref System.Double VBound, ref System.Int32 NumOfRadius, ref System.Object Radius, ref System.Object Location, ref System.Object UVParameter)
```

The help page gives `Location`, `NumOfRadius`, `Radius` and `UVParameter` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `UBound` (System.Double): MinMax UParameter
- `VBound` (System.Double): MinMax VParameter
- `NumOfRadius` (System.Int32): Number of radius; can be 0, 1, or 2
- `Radius` (System.Object): Minimum radius of curvature (see Remarks)
- `Location` (System.Object): Position where the minimum radius curvature occurred (see Remarks)
- `UVParameter` (System.Object): UV parameters; because points are UV, third ordinates are 0 (see Remarks)

## Return Value

True if operation succeeds, false if it fails

## Remarks

The search is confined to the portion of the selected curve lying inside of UBound and VBound.

COM returns these data types for these parameters:
- Radius: VARIANT of SafeDoubleArray
- Location: VARIANT of SafeDispatchArray of IMathpoint
- UVParameter: VARIANT of SafeDispatchArray of IMathpoint

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Example on the help page of ISurface.IFindMinimumRadius](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISurface~IFindMinimumRadius.html)

## See Also

- `ISurface.FindMinimumRadius`
- `IFace2.IGetUVBounds`
- `IFace2.GetUVBounds`
- `ICurve.FindMinimumRadius`
- `ICurve.IFindMinimumRadius`
- `ISurface.IParameterization`
- `ISurface.Parameterization`
