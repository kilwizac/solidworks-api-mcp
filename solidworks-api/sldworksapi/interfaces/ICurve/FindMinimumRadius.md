---
type: method
interface: ICurve
member: FindMinimumRadius
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents]
---

# ICurve.FindMinimumRadius

Finds the minimum radius of curvature of the selected curve and its position and u-v parameters.

## Signature

```csharp
System.Boolean FindMinimumRadius(System.Object Bound, ref System.Int32 NumOfRadius, ref System.Object Radius, ref System.Object Location, ref System.Object Parameter)
```

The help page gives `Location`, `NumOfRadius`, `Parameter` and `Radius` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Bound` (System.Object): Array of doubles containing the start and end boundaries (see Remarks)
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

- [Find Minimum Radius of Curve (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Find_Minimum_Radius_of_Curve_Example_VB.htm)

## See Also

- `ICurve.IFindMinimumRadius`
- `ISurface.FindMinimumRadius`
- `ISurface.IFindMinimumRadius`
- `ICurve.GetEndParams`
