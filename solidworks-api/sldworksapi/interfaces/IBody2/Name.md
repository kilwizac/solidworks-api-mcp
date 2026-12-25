---
type: property
interface: IBody2
member: Name
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [documents, geometry]
readonly: false
---

# IBody2.Name

Gets or sets the name of the selected body.

## Signature

```csharp
System.String Name {get; set;}
```

## Return Value

Name of selected body

## Remarks

If changing the name of the body, then the name must be unique and cannot contain the at-sign character (@). Before changing the name of the body, call IFeaturemanager::IsNameUsed to find out if the name is unique and valid. To see the new name of the body in the FeatureManager design tree, call IFeatureManager::UpdateFeatureTree to update it.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13

## Examples

- [Traverse Bodies (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Bodies_Example_CPlusPlusCLI.htm)
- [Get Bodies in Components (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Bodies_in_Components_Example_CSharp.htm)
- [Get Bodies in Componets (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Bodies_in_Components_Example_VBNET.htm)
- [Get Bodies in Components (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Bodies_in_Components_Example_VB.htm)
- [Get Solid Bodies from Cut-list Folders and Get Custom Properties (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Solid_Bodies_from_Cut-list_Folders_and_Get_Custom_Properties_Example_CSharp.htm)
- [Get Solid Bodies from Cut-list Folders and Get Custom Properties (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Solid_Bodies_from_Cut-list_Folders_and_Get_Custom_Properties_Example_VBNET.htm)
- [Get Solid Bodies from Cut-list Folders and Get Custom Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Solid_Bodies_from_Cut-list_Folders_and_Get_Custom_Properties_Example_VB.htm)
