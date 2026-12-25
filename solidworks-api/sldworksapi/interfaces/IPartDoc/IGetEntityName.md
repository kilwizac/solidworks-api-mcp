---
type: method
interface: IPartDoc
member: IGetEntityName
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, parts, ui]
---

# IPartDoc.IGetEntityName

Gets the name of the specified entity.

## Signature

```csharp
System.String IGetEntityName(Entity Entity)
```

## Parameters

- `Entity` (Entity): Entity

## Return Value

Name of entity

## Remarks

Valid for faces, edges, and vertices only.

SOLIDWORKS suggests that you use the more comprehensive method IModelDoc2::GetEntityName or IModelDoc2::IGetEntityName instead of this method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get Edge Data By Name (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Edge_Data_By_Name_Example_CPlusPlus_COM.htm)

## See Also

- `IPartDoc.DeleteEntityName`
- `IPartDoc.GetEntityByName`
- `IPartDoc.GetEntityName`
- `IPartDoc.GetNamedEntities`
- `IPartDoc.GetNamedEntitiesCount`
- `IPartDoc.IDeleteEntityName`
- `IPartDoc.IGetEntityByName`
- `IPartDoc.IGetNamedEntities`
- `IPartDoc.SetEntityName`
