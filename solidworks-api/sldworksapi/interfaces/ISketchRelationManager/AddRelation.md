---
type: method
interface: ISketchRelationManager
member: AddRelation
returns: SketchRelation
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [sketches]
---

# ISketchRelationManager.AddRelation

Adds a relation to the specified entities in the active sketch.

## Signature

```csharp
SketchRelation AddRelation(System.Object Entities, System.Int32 RelationType)
```

## Parameters

- `Entities` (System.Object): Array of entities to which add the relation
- `RelationType` (System.Int32): Type of relation as defined by swConstraintType_e

## Return Value

Sketch relation

## Remarks

A sketch must be active for this method to have any effect. Use IModelDoc2::GetActiveSketch2 or IModelDoc2::IGetActiveSketch2 to determine if a sketch is active.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ISketchRelationManager.IAddRelation`
- `ISketchRelationManager.GetRelationsCount`
