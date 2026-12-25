---
type: method
interface: IDimXpertIntersectLineFeature
member: GetPlaneFeatures
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IDimXpertIntersectLineFeature.GetPlaneFeatures

Gets the DimXpert plane features that intersect on this DimXpert intersect line.

## Signature

```csharp
System.Boolean GetPlaneFeatures(out DimXpertPlaneFeature Plane1, out DimXpertPlaneFeature Plane2)
```

## Parameters

- `Plane1` (DimXpertPlaneFeature): IDimXpertPlaneFeature
- `Plane2` (DimXpertPlaneFeature): IDimXpertPlaneFeature

## Return Value

True if method call is successful; false otherwise

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0
