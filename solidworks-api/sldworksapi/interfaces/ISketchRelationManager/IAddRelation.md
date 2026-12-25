---
type: method
interface: ISketchRelationManager
member: IAddRelation
returns: SketchRelation
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [sketches]
---

# ISketchRelationManager.IAddRelation

Adds a relation to the specified entities in the active sketch.

## Signature

```csharp
SketchRelation IAddRelation(System.Int32 NumEntities, ref System.Object EntityArray, System.Int32 RelationType)
```

## Parameters

- `NumEntities` (System.Int32): Number of entities to which to add the relation
- `EntityArray` (System.Object): Array of entities to which to add the relation
- `RelationType` (System.Int32): Type of relation as defined by swConstraintType_e

## Return Value

Sketch relation

## Remarks

A sketch must be active for this method to have any effect. Use IModelDoc2::GetActiveSketch2 or IModelDoc2::IGetActiveSketch2 to determine if a sketch is active.

Call ISketchRelationManager::GetRelationsCount before calling this method to get the value for NumEntities.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ISketchRelationManager.AddRelation`
