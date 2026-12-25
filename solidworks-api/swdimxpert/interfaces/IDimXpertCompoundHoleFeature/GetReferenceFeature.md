---
type: method
interface: IDimXpertCompoundHoleFeature
member: GetReferenceFeature
returns: DimXpertFeature
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IDimXpertCompoundHoleFeature.GetReferenceFeature

Gets the reference DimXpert feature for this DimXpert compound hole.

## Signature

```csharp
DimXpertFeature GetReferenceFeature()
```

## Return Value

IDimXpertFeature

## Remarks

The reference feature is used to dimension the depth of a blind hole. This method currently returns a plane feature but could return another feature type. Cast the object returned by this method to IDimXpertPlaneFeature.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get More DimXpert Feature Examples (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Feature2_Example_VB.htm)
- [Get More DimXpert Feature Examples (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Feature2_Example_VBNET.htm)
