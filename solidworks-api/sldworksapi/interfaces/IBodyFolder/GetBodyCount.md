---
type: method
interface: IBodyFolder
member: GetBodyCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP2
categories: [features, geometry]
---

# IBodyFolder.GetBodyCount

Gets the number of bodies in the folder.

## Signature

```csharp
System.Int32 GetBodyCount()
```

## Return Value

Number of bodies in the folder

## Remarks

Use this method before using IBodyFolder::IGetBodies.

See Accessing Bodies in Body Folders for details about the BodyFolder interface.

## Availability

SOLIDWORKS 2005 SP2, Revision Number 13

## Examples

- [Get Bodies in Body Folders (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Bodies_in_Body_Folders_Example_VB.htm)
- [Get Custom Properties for Configuration (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Custom_Properties_for_Configuration_Example_VB.htm)
- [Get Features of Multibody Sheet Metal Part (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Features_of_Multibody_Sheet_Metal_Part_Example_CSharp.htm)
- [Get Features of Multibody Sheet Metal Part (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Features_of_Multibody_Sheet_Metal_Part_Example_VBNET.htm)
- [Get Features of Multibody Sheet Metal Part (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Features_of_Multibody_Sheet_Metal_Part_Example_VB.htm)
- [Get Solid Bodies from Cut-list Folders and Get Custom Properties (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Solid_Bodies_from_Cut-list_Folders_and_Get_Custom_Properties_Example_CSharp.htm)
- [Get Solid Bodies from Cut-list Folders and Get Custom Properties (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Solid_Bodies_from_Cut-list_Folders_and_Get_Custom_Properties_Example_VBNET.htm)
- [Get Solid Bodies from Cut-list Folders and Get Custom Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Solid_Bodies_from_Cut-list_Folders_and_Get_Custom_Properties_Example_VB.htm)

## See Also

- `IBodyFolder.GetBodies`
