---
type: method
interface: IDimXpertCompoundClosedSlot3DFeature
member: GetPlaneFeatures
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IDimXpertCompoundClosedSlot3DFeature.GetPlaneFeatures

Gets the DimXpert plane features for both sides of this DimXpert compound closed slot.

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

## Examples

- [Get DimXpert Feature Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Feature_Example_VB.htm)
- [Get DimXpert Feature Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Feature_Example_VBNET.htm)
