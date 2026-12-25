---
type: interface
interface: IWeldmentBeadFeatureData
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [features]
---

# IWeldmentBeadFeatureData

Allows access to a weldment bead feature.

## Remarks

A bead can be applied to two sides: arrow or other. All of these methods and properties use one of these sides as input. A staggered type of weld bead requires applying the weld bead to both sides.

## Examples

- [Modify Fillet Weld Bead (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Modify_Fillet_Weld_Bead_Example_VB.htm)
- [Modify Fillet Weld Bead (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Modify_Fillet_Weld_Bead_Example_VBNET.htm)
- [Modify Fillet Weld Bead (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Modify_Fillet_Weld_Bead_Example_CSharp.htm)

## See Also

- `IFeatureManager.InsertFilletBeadFeature`
- `IWeldBead`
- `IFeatureManager.InsertFilletBeadFeature3`
- `IAssemblyDoc.InsertWeld`
- `IAssemblyDoc.InsertWeld2`

## Accessors

- `IFeature.GetDefinition`
- `IFeature.IGetDefinition`
