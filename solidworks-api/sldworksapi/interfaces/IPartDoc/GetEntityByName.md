---
type: method
interface: IPartDoc
member: GetEntityByName
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, parts, ui]
---

# IPartDoc.GetEntityByName

Gets an entity (face, edge, vertex) by name.

## Signature

```csharp
System.Object GetEntityByName(System.String Name, System.Int32 EntityType)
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
- swSelVERTICES

Another way to obtain an IEntity object based on its name is to traverse the body topology (for example, use IBody2::GetFirstFace or IBody2::IGetFirstFace and so on) and use IModelDoc2::GetEntityName or IModelDoc2::IGetEntityName to determine when you have located the desired entity.

Because the names of entities are stored with the part document, this method resides on the IPartDoc object.

## Examples

- [Get Entity By Name (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Entity_By_Name_Example.htm)

## See Also

- `IPartDoc.IGetEntityByName`
- `IPartDoc.IGetEntityName`
- `IPartDoc.IGetNamedEntities`
- `IPartDoc.GetEntityName`
- `IPartDoc.GetNamedEntities`
- `IPartDoc.GetNamedEntitiesCount`
- `IPartDoc.SetEntityName`
- `IPartDoc.DeleteEntityName`
- `IPartDoc.IDeleteEntityName`
