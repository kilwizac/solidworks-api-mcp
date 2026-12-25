---
type: interface
interface: ICornerManagementFolder
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [features]
---

# ICornerManagementFolder

Allows access to a corner management folder in a structure system.

## Remarks

A Corner Management folder is automatically created in the FeatureManager design tree when a structure system is created.

For more information, see the SOLIDWORKS Design user-interface help > Weldments and Structure System > Structure System > Corner Management topic.

## Availability

Listed as new in SOLIDWORKS 2023 SP0 by the release notes.

## Examples

- [Access Structure System Corner Treatments (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Access_Structure_System_Corner_Treatments_Example_VB.htm)
- [Access Structure System Corner Treatments (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Access_Structure_System_Corner_Treatments_Example_VB.htm)
- [Access Structure System Corner Treatments (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Access_Structure_System_Corner_Treatments__Example_CSharp.htm)

## Accessors

- IFeatureManager::GetCornerManagementFolders and then IFeature::GetSpecificFeature2
