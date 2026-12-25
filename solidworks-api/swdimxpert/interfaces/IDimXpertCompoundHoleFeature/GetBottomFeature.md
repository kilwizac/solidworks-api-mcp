---
type: method
interface: IDimXpertCompoundHoleFeature
member: GetBottomFeature
returns: DimXpertFeature
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IDimXpertCompoundHoleFeature.GetBottomFeature

Gets the bottom DimXpert feature for this DimXpert compound hole.

## Signature

```csharp
DimXpertFeature GetBottomFeature()
```

## Return Value

IDimXpertFeature

## Remarks

Only blind holes have bottom features. The bottom feature of a blind hole is a DimXpert plane feature in which the plane is perpendicular to the hole axis.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get More DimXpert Feature Examples (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Feature2_Example_VB.htm)
- [Get More DimXpert Feature Examples (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Feature2_Example_VBNET.htm)
