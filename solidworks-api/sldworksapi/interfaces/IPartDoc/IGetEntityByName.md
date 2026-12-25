---
type: method
interface: IPartDoc
member: IGetEntityByName
returns: Entity
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, parts, ui]
---

# IPartDoc.IGetEntityByName

Gets an entity (face, edge, vertex) by name.

## Signature

```csharp
Entity IGetEntityByName(System.String Name, System.Int32 EntityType)
```

## Parameters

- `Name` (System.String): Name of entity
- `EntityType` (System.Int32): Entity type as defined in swSelectType_e (see Remarks)

## Return Value

Entity

## Remarks

Valid entityType types:
- swSelFACES
- swSelEDGES
- swSeleVERTICES

Another way to obtain an IEntity object based on its name is to traverse the body topology (for example, use IBody2::GetFirstFace or IBody2::IGetFirstFace and so on) and use IModelDoc2::GetEntityName or IModelDoc2::IGetEntityName to determine when you have located the desired entity.

Because the names of entities are stored with the part document, this method resides on the IPartDoc object.

## Examples

- [Get Edge Data By Name (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Edge_Data_By_Name_Example_CPlusPlus_COM.htm)

## See Also

- `IPartDoc.GetEntityByName`
- `IPartDoc.GetEntityName`
- `IPartDoc.DeleteEntityName`
- `IPartDoc.GetNamedEntities`
- `IPartDoc.IDeleteEntityName`
- `IPartDoc.IGetEntityName`
- `IPartDoc.IGetNamedEntities`
- `IPartDoc.SetEntityName`
