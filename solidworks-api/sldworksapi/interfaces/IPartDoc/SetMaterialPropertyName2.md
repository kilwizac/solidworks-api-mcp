---
type: method
interface: IPartDoc
member: SetMaterialPropertyName2
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [core, parts, ui]
---

# IPartDoc.SetMaterialPropertyName2

Sets the name of the material property for the specified configuration.

## Signature

```csharp
void SetMaterialPropertyName2(System.String ConfigName, System.String Database, System.String Name)
```

## Parameters

- `ConfigName` (System.String): Name of configuration
- `Database` (System.String): Name of the material database (see Remarks)
- `Name` (System.String): Name of material (see Remarks)

## Remarks

This method only supports parts.

Click Tools > Options > System Options > File Locations > Material Databases to verify that a folder for Database is specified.

If Database is an empty string, then the default sldmaterials is used. Otherwise, specify the material database file name with the .sldmat filename extension. For example:

```
PartDoc.SetMaterialPropertyName2 "AddHoles", "solidworks materials.sldmat", "Alloy Steel"
```

- or -

```
PartDoc.SetMaterialPropertyName2 "AddHoles", "c:\Program Files\SOLIDWORKS\lang\english\sldmaterials\solidworks materials.sldmat", "Alloy Steel"
```

To remove a material, pass an empty string to Name.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Get and Set Material Visual Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Material_Visual_Properties_Example_VB.htm)
- [Get and Set Material Visual Properties (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Material_Visual_Properties_Example_VBNET.htm)
- [Get and Set Material Visual Properties (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Material_Visual_Properties_Example_CSharp.htm)

## See Also

- `IPartDoc.GetMaterialPropertyName2`
- `IPartDoc.GetMaterialVisualProperties`
- `IPartDoc.SetMaterialVisualProperties`
- `IPartDoc.IMaterialPropertyValues`
- `IPartDoc.MaterialIdName`
- `IPartDoc.MaterialPropertyValues`
- `IPartDoc.MaterialUserName`
