---
type: method
interface: IDimXpertCompoundHoleFeature
member: GetSubFeatures
returns: System.Object
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IDimXpertCompoundHoleFeature.GetSubFeatures

Gets all of the sub-features of this DimXpert compound hole.

## Signature

```csharp
System.Object GetSubFeatures()
```

## Return Value

Array of IDimXpertFeatures

## Remarks

This method returns all sub-features of the hole feature. All of the sub-features returned by this method do not appear on the DimXpertManager tab of the Management Panel. Functional geometry sub-features such as planes and cylinders that represent each individual face of a part are for internal use only. These sub-features do not appear in the DimXpertManager tree. However, manufacturing sub-features that are significant for downstream machining and inspection do appear in the DimXpertManager tree.

For example, the sub-features of a simple hole are related to functional geometry and are not listed in the DimXpertManager tree. However, the sub-features of a hole pattern are manufacturing features (e.g., simple holes) that are significant for downstream processes. These manufacturing features are listed in the DimXpertManager tree.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get More DimXpert Feature Examples (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Feature2_Example_VB.htm)
- [Get More DimXpert Feature Examples (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Feature2_Example_VBNET.htm)
