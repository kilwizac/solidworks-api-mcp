---
type: method
interface: IDimXpertCompoundNotchFeature
member: GetNominalNotch
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IDimXpertCompoundNotchFeature.GetNominalNotch

Gets various attributes for this DimXpert compound notch.

## Signature

```csharp
System.Boolean GetNominalNotch(out System.Double Width, out System.Double Length, out System.Double X, out System.Double Y, out System.Double Z, out System.Double I, out System.Double J, out System.Double K, out System.Double LongitudeI, out System.Double LongitudeJ, out System.Double LongitudeK)
```

## Parameters

- `Width` (System.Double): Width of the notch
- `Length` (System.Double): Length of the notch
- `X` (System.Double): X-coordinate of the notch
- `Y` (System.Double): Y-coordinate of the notch
- `Z` (System.Double): Z-coordinate of the notch
- `I` (System.Double): I component of the direction vector of the notch
- `J` (System.Double): J component of the direction vector of the notch
- `K` (System.Double): K component of the direction vector of the notch
- `LongitudeI` (System.Double): I component of the longitudinal unit vector of the notch
- `LongitudeJ` (System.Double): J component of the longitudinal unit vector of the notch
- `LongitudeK` (System.Double): K component of the longitudinal unit vector of the notch

## Return Value

True if method call is successful; false otherwise

## Remarks

The longitudinal i, j, and k component vectors indicate the direction of a notch's length with respect to its part axes. For example, if the length of a notch goes along the y-axis of the part, its longitudinal vector is (0, 1, 0).

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get More DimXpert Feature Examples (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Feature2_Example_VB.htm)
- [Get More DimXpert Feature Examples (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Feature2_Example_VBNET.htm)
