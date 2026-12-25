---
type: method
interface: IDimXpertBestfitPlaneFeature
member: GetNominalPlane
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IDimXpertBestfitPlaneFeature.GetNominalPlane

Gets the coordinates and vector for this DimXpert best fit plane.

## Signature

```csharp
System.Boolean GetNominalPlane(out System.Double X, out System.Double Y, out System.Double Z, out System.Double I, out System.Double J, out System.Double K)
```

## Parameters

- `X` (System.Double): x coordinate of the plane
- `Y` (System.Double): y coordinate of the plane
- `Z` (System.Double): z coordinate of the plane
- `I` (System.Double): i component of the direction vector of the plane
- `J` (System.Double): j component of the direction vector of the plane
- `K` (System.Double): k component of the direction vector of the plane

## Return Value

True if method call is successful; false otherwise

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0
