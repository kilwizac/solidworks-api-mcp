---
type: property
interface: IStructuralMemberFeatureData
member: ConfigurationName
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features]
readonly: false
---

# IStructuralMemberFeatureData.ConfigurationName

Gets or sets the name of the configuration in the custom weldment profile for this structural member.

## Signature

```csharp
System.String ConfigurationName {get; set;}
```

## Return Value

Name of the configuration in the custom weldment profile or an empty string (see Remarks)

## Remarks

An empty string indicates that a configuration in a custom weldment profile was not used for this structural member.

See:
- IFeatureManager::InsertStructuralWeldment5 for details about inserting a structural member using a configuration in a custom weldment profile.
- SOLIDWORKS Help for details about custom weldment profiles.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Insert Structural Weldments Using Custom Weldment Profile (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Structural_Weldments_Using_Custom_Weldment_Profile_Example_CSharp.htm)
- [Insert Structural Weldments Using Custom Weldment Profile (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Structural_Weldments_Using_Custom_Weldment_Profile_Example_VBNET.htm)
- [Insert Structural Weldments Using Custom Weldment Profile (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Structural_Weldments_Using_Custom_Weldment_Profile_Example_VB.htm)
