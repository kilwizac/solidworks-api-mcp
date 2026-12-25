---
type: method
interface: ISldWorks
member: GetMaterialDatabases
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [core, documents, ui]
---

# ISldWorks.GetMaterialDatabases

Gets the names of the material databases.

## Signature

```csharp
System.Object GetMaterialDatabases()
```

## Return Value

Array of strings of the names of the material databases

## Remarks

Material database names must be unique. Do not re-use the name of a material database.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Get Material Database and XML Schema File Names (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Material_Database_and_XML_Schema_File_Names_Example_VB.htm)
- [Get Material Database Paths of Document (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Material_Database_Paths_of_Document_Example_VB.htm)
- [Set Material (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Material_Example_CSharp.htm)
- [Set Material (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Material_Example_VBNET.htm)
- [Set Material (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Material_Example_VB.htm)

## See Also

- `ISldWorks.GetMaterialDatabaseCount`
- `ISldWorks.IGetMaterialDatabases`
- `ISldWorks.GetMaterialSchemaPathName`
