---
type: method
interface: IPartDoc
member: GetMaterialPropertyName2
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [core, parts, ui]
---

# IPartDoc.GetMaterialPropertyName2

Gets the names of the material database and the material for the specified configuration.

## Signature

```csharp
System.String GetMaterialPropertyName2(System.String ConfigName, out System.String Database)
```

## Parameters

- `ConfigName` (System.String): Name of configuration (see Remarks)
- `Database` (System.String): Name of material database

## Return Value

Name of material

## Remarks

This method gets the name of the material database and an entry in the material database that you need for the XML lookup. Open the database as an XML stream and work with the XML API to get the data.

| If... | Then... |
|---|---|
| Only the default configuration exists for the part | Use "" for ConfigName |
| A material was not applied to the configuration | Database name and return value are blank |

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Get Material Database Paths of Document (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Material_Database_Paths_of_Document_Example_VB.htm)
- [Get Material (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Material_Example_VB.htm)

## See Also

- `IPartDoc.GetMaterialVisualProperties`
- `IPartDoc.SetMaterialPropertyName2`
- `IPartDoc.SetMaterialVisualProperties`
- `IPartDoc.MaterialIdName`
- `IPartDoc.MaterialPropertyValues`
- `IPartDoc.IMaterialPropertyValues`
- `IPartDoc.MaterialUserName`
