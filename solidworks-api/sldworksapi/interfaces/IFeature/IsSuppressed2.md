---
type: method
interface: IFeature
member: IsSuppressed2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features]
---

# IFeature.IsSuppressed2

Gets whether the feature in the specified configurations is suppressed.

## Signature

```csharp
System.Object IsSuppressed2(System.Int32 Config_opt, System.Object Config_names)
```

## Parameters

- `Config_opt` (System.Int32): Configuration option as defined by swInConfigurationOpts_e
- `Config_names` (System.Object): Array of configuration names

## Return Value

Array of Booleans indicating the suppression states for the feature in the specified configurations

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Is Feature Suppressed in Configuration (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Is_Feature_Suppressed_in_Specified_Configurations_Example_VB.htm)
- [Get Solid Bodies from Cut-list Folders and Get Custom Properties (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Solid_Bodies_from_Cut-list_Folders_and_Get_Custom_Properties_Example_CSharp.htm)
- [Get Solid Bodies from Cut-list Folders and Get Custom Properties (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Solid_Bodies_from_Cut-list_Folders_and_Get_Custom_Properties_Example_VBNET.htm)
- [Get Solid Bodies from Cut-list Folders and Get Custom Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Solid_Bodies_from_Cut-list_Folders_and_Get_Custom_Properties_Example_VB.htm)

## See Also

- `IFeature.IIsSuppressed2`
- `IFeature.SetSuppression2`
- `IFeature.ISetSuppression2`
- `IFeature.Visible`
