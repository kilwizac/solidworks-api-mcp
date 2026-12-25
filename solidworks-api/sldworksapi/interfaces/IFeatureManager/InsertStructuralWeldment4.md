---
type: method
interface: IFeatureManager
member: InsertStructuralWeldment4
returns: Feature
docset: sldworksapi
deprecated: true
since_version: 2011 SP0
categories: [features]
---

# IFeatureManager.InsertStructuralWeldment4

Obsolete. Superseded by IFeatureManager::InsertStructuralWeldment5.

## Signature

```csharp
Feature InsertStructuralWeldment4(System.String Path, System.Int32 ConnectedSegmentsOption, System.Boolean AllowProtrusion, System.Object Groups)
```

## Parameters

- `Path` (System.String): Full path name of the type of structural member (see Remarks)
- `ConnectedSegmentsOption` (System.Int32): Option as defined in swConnectedSegmentsOption_e
- `AllowProtrusion` (System.Boolean): True to allow protrusion, false to not
- `Groups` (System.Object): Array of IStructuralMemberGroup

## Return Value

IFeature

## Remarks

Populate Path using a weldment profile (*.sldlfp) from install_dir\lang\lang\weldment profiles.

Use IFeatureManager::CreateStructuralMemberGroup, IStructuralMemberFeatureData::Groups, or IStructuralMemberFeatureData::IGetGroups to populate the Groups parameter.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Insert Structural Weldment (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Structural_Weldment_Example_CSharp.htm)
- [Insert Structural Weldment (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Structural_Weldment_Example_VBNET.htm)
- [Insert Structural Weldment (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Structural_Weldment_Example_VB.htm)

## See Also

- `IStructuralMemberFeatureData`
- `IStructuralMemberGroup`
