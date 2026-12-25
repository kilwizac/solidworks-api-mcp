---
type: method
interface: ISketchRelationManager
member: IGetAllowedRelations
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [sketches]
---

# ISketchRelationManager.IGetAllowedRelations

Gets the types of sketch relations valid for the specified entities.

## Signature

```csharp
System.Int32 IGetAllowedRelations(System.Int32 NumEntities, ref System.Object EntityArray, System.Int32 NumAllowedRelations)
```

## Parameters

- `NumEntities` (System.Int32): Number of entities
- `EntityArray` (System.Object): Array of entities
- `NumAllowedRelations` (System.Int32): Number of relations valid for the specified entities

## Return Value

- in-process, unmanaged C++: Pointer to an array of sketch relation types valid for the specified entities as defined in swConstraintType_e

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call ISketchRelationManager::IGetAllowedRelationsCount before calling this method to get the value for NumEntities.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ISketchRelationManager.GetAllowedRelations`
