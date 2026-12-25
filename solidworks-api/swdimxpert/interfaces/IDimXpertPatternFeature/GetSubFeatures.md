---
type: method
interface: IDimXpertPatternFeature
member: GetSubFeatures
returns: System.Object
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IDimXpertPatternFeature.GetSubFeatures

Gets all of the sub-features of this DimXpert pattern feature.

## Signature

```csharp
System.Object GetSubFeatures()
```

## Return Value

Array of IDimXpertFeatures

## Remarks

This method returns all sub-features of the pattern feature. All of the sub-features returned by this method do not appear on the DimXpertManager tab of the Management Panel. Functional geometry sub-features such as planes and cylinders that represent each individual face of a part are for internal use only. These sub-features do not appear in the DimXpertManager tree. However, manufacturing sub-features that are significant for downstream machining and inspection of the pattern do appear in the DimXpertManager tree.

For example, the sub-features of a simple hole are related to functional geometry and are not listed in the DimXpertManager tree. However, the sub-features of a hole pattern are manufacturing features (e.g., simple holes) that are significant for downstream processes. These manufacturing features are listed in the DimXpertManager tree.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get and Set Pattern Example (C#)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_and_Set_Pattern_Example_CSharp.htm)
- [Get and Set Pattern Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_and_Set_Pattern_Example_VBNET.htm)
- [Get and Set Pattern Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_and_Set_Pattern_Example_VB.htm)
- [Get DimXpert Feature Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Feature_Example_VB.htm)
- [Get DimXpert Feature Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Feature_Example_VBNET.htm)
