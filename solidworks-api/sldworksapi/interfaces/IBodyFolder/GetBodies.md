---
type: method
interface: IBodyFolder
member: GetBodies
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2005 SP2
categories: [features, geometry]
---

# IBodyFolder.GetBodies

Gets the bodies in the folder.

## Signature

```csharp
System.Object GetBodies()
```

## Return Value

Array of IBody2 objects

## Remarks

This method gets the bodies in the folder in the order in which they appear in the FeatureManager design tree; it does not get the bodies in any subfolders. See Accessing Bodies in Body Folders for details about the IBodyFolder interface.

## Availability

SOLIDWORKS 2005 SP2, Revision Number 13

## Examples

- [Get Bodies in Body Folders (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Bodies_in_Body_Folders_Example_VB.htm)
- [Get Features of Multibody Sheet Metal Part (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Features_of_Multibody_Sheet_Metal_Part_Example_CSharp.htm)
- [Get Features of Multibody Sheet Metal Part (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Features_of_Multibody_Sheet_Metal_Part_Example_VBNET.htm)
- [Get Features of Multibody Sheet Metal Part (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Features_of_Multibody_Sheet_Metal_Part_Example_VB.htm)
- [Get Solid Bodies from Cut-list Folders and Get Custom Properties (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Solid_Bodies_from_Cut-list_Folders_and_Get_Custom_Properties_Example_CSharp.htm)
- [Get Solid Bodies from Cut-list Folders and Get Custom Properties (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Solid_Bodies_from_Cut-list_Folders_and_Get_Custom_Properties_Example_VBNET.htm)
- [Get Solid Bodies from Cut-list Folders and Get Custom Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Solid_Bodies_from_Cut-list_Folders_and_Get_Custom_Properties_Example_VB.htm)

## See Also

- `IBodyFolder.IGetBodies`
- `IBodyFolder.GetBodyCount`
