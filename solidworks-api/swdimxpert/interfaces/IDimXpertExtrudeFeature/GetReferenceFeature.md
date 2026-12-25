---
type: method
interface: IDimXpertExtrudeFeature
member: GetReferenceFeature
returns: DimXpertFeature
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IDimXpertExtrudeFeature.GetReferenceFeature

Gets the reference DimXpert feature for this DimXpert extrude.

## Signature

```csharp
DimXpertFeature GetReferenceFeature()
```

## Return Value

IDimXpertFeature

## Remarks

The reference feature is used to dimension the depth of a blind extrude. This method currently returns a plane feature but could return another feature type. Cast the object returned by this method to IDimXpertPlaneFeature.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get DimXpert Extrude Feature Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Extrude_Feature_Example_VB.htm)
- [Get DimXpert Extrude Feature Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Extrude_Feature_Example_VBNET.htm)
