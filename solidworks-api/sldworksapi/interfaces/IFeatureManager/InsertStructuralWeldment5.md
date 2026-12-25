---
type: method
interface: IFeatureManager
member: InsertStructuralWeldment5
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features]
---

# IFeatureManager.InsertStructuralWeldment5

Inserts a structural weldment feature.

## Signature

```csharp
Feature InsertStructuralWeldment5(System.String Path, System.Int32 ConnectedSegmentsOption, System.Boolean AllowProtrusion, System.Object Groups, System.String ConfigurationName)
```

## Parameters

- `Path` (System.String): Path and file name of the type of structural member (see Remarks)
- `ConnectedSegmentsOption` (System.Int32): Option as defined in swConnectedSegmentsOption_e
- `AllowProtrusion` (System.Boolean): True to allow protrusion, false to not
- `Groups` (System.Object): Array of IStructuralMemberGroup objects
- `ConfigurationName` (System.String): Name of the configuration in a custom weldment profile or an empty string (see Remarks)

## Return Value

Structural weldment feature

## Remarks

Specify Path using either:
- SOLIDWORKS-supplied weldment profile (*.sldlfp) from install_dir\lang\lang\weldment profiles
  - or -
- custom weldment profile (*.sldlfp); see the SOLIDWORKS Help for details about custom weldment profiles

| If using... | Then specify ConfigurationName as... |
|---|---|
| SOLIDWORKS-supplied weldment profile | Empty string |
| Custom weldment profile | Name of the configuration in the custom weldment profile |

Use IFeatureManager::CreateStructuralMemberGroup, IStructuralMemberFeatureData::Groups, or IStructuralMemberFeatureData::IGetGroups to populate the Groups parameter.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Insert Structural Weldments Using Custom Weldment Profile (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Structural_Weldments_Using_Custom_Weldment_Profile_Example_CSharp.htm)
- [Insert Structural Weldments Using Custom Weldment Profile (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Structural_Weldments_Using_Custom_Weldment_Profile_Example_VBNET.htm)
- [Insert Structural Weldments Using Custom Weldment Profile (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Structural_Weldments_Using_Custom_Weldment_Profile_Example_VB.htm)

## See Also

- `IStructuralMemberFeatureData`
- `IStructuralMemberGroup`
- `IStructuralMemberFeatureData.ConfigurationName`
