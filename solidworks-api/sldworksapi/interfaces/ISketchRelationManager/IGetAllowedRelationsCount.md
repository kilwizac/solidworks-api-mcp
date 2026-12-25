---
type: method
interface: ISketchRelationManager
member: IGetAllowedRelationsCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [sketches]
---

# ISketchRelationManager.IGetAllowedRelationsCount

Gets the number of sketch relations valid for the specified entities.

## Signature

```csharp
System.Int32 IGetAllowedRelationsCount(System.Int32 NumEntities, ref System.Object EntityArray)
```

## Parameters

- `NumEntities` (System.Int32): Number of entities
- `EntityArray` (System.Object): Array of entities

## Return Value

Number of sketch relations valid for the specified entities

## Remarks

Call this method before calling ISketchRelationManager::IGetAllowedRelations to get the size of the array for that method.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ISketchRelationManager.GetAllowedRelations`
