---
type: method
interface: IDimXpertCompoundWidthFeature
member: GetPlaneFeatures
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IDimXpertCompoundWidthFeature.GetPlaneFeatures

Gets the DimXpert plane features for both sides of this DimXpert compound width.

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
