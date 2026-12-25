---
type: method
interface: ISketchRelationManager
member: GetAllowedRelations
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [sketches]
---

# ISketchRelationManager.GetAllowedRelations

Gets the types of sketch relations valid for the specified entities.

## Signature

```csharp
System.Object GetAllowedRelations(System.Object Entities)
```

## Parameters

- `Entities` (System.Object): Array of entities

## Return Value

Array of sketch relation types valid for the specified entities as defined in swConstraintType_e

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ISketchRelationManager.IGetAllowedRelations`
- `ISketchRelationManager.IGetAllowedRelationsCount`
