---
type: interface
interface: IGeneralToleranceTableFeature
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [drawings, features]
---

# IGeneralToleranceTableFeature

Allows access to the general tolerance table feature.

## Remarks

You can access this object by calling:
- ISelectionMgr::GetSelectedObject6 after selecting a general tolerance table feature in the Tables folder of the FeatureManager design tree

- or -

- IGeneralToleranceTableAnnotation::GeneralToleranceTableFeature

## Availability

Listed as new in SOLIDWORKS 2018 SP0 by the release notes.

## Examples

- [Insert General Tolerance Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_General_Tolerance_Table_Example_VB.htm)
- [Insert General Tolerance Table (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_General_Tolerance_Table_Example_VBNET.htm)
- [Insert General Tolerance Table (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_General_Tolerance_Table_Example_CSharp.htm)

## See Also

- `IGeneralTableFeature`
- `IModelDocExtension.InsertGeneralToleranceTableAnnotation`
