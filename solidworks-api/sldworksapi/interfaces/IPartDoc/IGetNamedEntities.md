---
type: method
interface: IPartDoc
member: IGetNamedEntities
returns: Entity
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, parts, ui]
---

# IPartDoc.IGetNamedEntities

Gets an array of names of named entities (face, edge, vertex, and so on) in this part.

## Signature

```csharp
Entity IGetNamedEntities(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of named entities

## Return Value

- in-process, unmanaged C++: Pointer to an array of named entities

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call IPartDoc::GetNamedEntitiesCount before calling this method to get Count.

## Examples

- [Get Named Entities (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Named_Entities_Example_CPlusPlus_COM.htm)

## See Also

- `IPartDoc.GetEntityByName`
- `IPartDoc.GetEntityName`
- `IPartDoc.GetNamedEntities`
- `IPartDoc.GetNamedEntitiesCount`
- `IPartDoc.DeleteEntityName`
- `IPartDoc.IGetEntityByName`
- `IPartDoc.IGetEntityName`
- `IPartDoc.IDeleteEntityName`
- `IPartDoc.SetEntityName`
