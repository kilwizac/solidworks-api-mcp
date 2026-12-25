---
type: method
interface: ICurve
member: IFindMinimumRadius
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents]
---

# ICurve.IFindMinimumRadius

Finds the minimum radius of curvature of the selected curve and its position and u-v parameters.

## Signature

```csharp
System.Boolean IFindMinimumRadius(ref System.Double Bound, ref System.Int32 NumOfRadius, ref System.Object Radius, ref System.Object Location, ref System.Object Parameter)
```

The help page gives `Location`, `NumOfRadius`, `Parameter` and `Radius` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Bound` (System.Double): Array containing the start and end boundary parameters (see Remarks)
- `NumOfRadius` (System.Int32): Number of radius returned; can be 0 or 1
- `Radius` (System.Object): Minimum radius of curvature (see Remarks)
- `Location` (System.Object): Position where minimum radius curvature occurred (see Remarks)
- `Parameter` (System.Object): Curve parameter (see Remarks)

## Return Value

True if operation succeeds, false if it fails

## Remarks

The search is confined to the portion of the selected curve lying inside of Bound.

COM returns these data types for these parameters:
- Radius: VARIANT of SafeDoubleArray
- Location: VARIANT of SafeDispatchArray of IMathpoint
- Parameter: VARIANT of SafeDoubleArray

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Example on the help page of ICurve.IFindMinimumRadius](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ICurve~IFindMinimumRadius.html)

## See Also

- `ICurve.FindMinimumRadius`
- `ISurface.FindMinimumRadius`
- `ISurface.IFindMinimumRadius`
- `ICurve.GetEndParams`
