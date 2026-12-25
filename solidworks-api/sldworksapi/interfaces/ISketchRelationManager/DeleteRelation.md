---
type: method
interface: ISketchRelationManager
member: DeleteRelation
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [sketches]
---

# ISketchRelationManager.DeleteRelation

Deletes the specified logical sketch relation in sketch.

## Signature

```csharp
System.Boolean DeleteRelation(SketchRelation ThisRelation)
```

## Parameters

- `ThisRelation` (SketchRelation): Sketch relation

## Return Value

True if the sketch relation is deleted, false if not

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ISketchRelationManager.DeleteAllRelations`
