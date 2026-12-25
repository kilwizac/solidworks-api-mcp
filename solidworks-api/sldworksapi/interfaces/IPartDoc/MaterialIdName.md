---
type: property
interface: IPartDoc
member: MaterialIdName
returns: System.String
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, parts, ui]
readonly: false
---

# IPartDoc.MaterialIdName

Gets or sets the material name.

## Signature

```csharp
System.String MaterialIdName {get; set;}
```

## Return Value

Material name (see Remarks)

## Remarks

This property returns a string that contains three pieces of information separated by a pipe "|":
- Database name
- Material name
- Database ID of material

Example:

MY MATERIALS|1.0038 (S235JR)|277

## Examples

- [Get Material Property Names (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Material_Property_Names_Example_VB.htm)
- [Set Material Property Name (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Material_Property_Name_Example_VB.htm)

## See Also

- `IPartDoc.GetMaterialPropertyName2`
- `IPartDoc.GetMaterialVisualProperties`
- `IPartDoc.SetMaterialPropertyName2`
- `IPartDoc.SetMaterialVisualProperties`
- `IPartDoc.IMaterialPropertyValues`
- `IPartDoc.MaterialPropertyValues`
- `IPartDoc.MaterialUserName`
