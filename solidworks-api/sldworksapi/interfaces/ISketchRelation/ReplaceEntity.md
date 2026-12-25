---
type: method
interface: ISketchRelation
member: ReplaceEntity
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
---

# ISketchRelation.ReplaceEntity

Replaces an entity in this sketch relation.

## Signature

```csharp
System.Boolean ReplaceEntity(System.Object OldEntity, System.Object NewEntity)
```

## Parameters

- `OldEntity` (System.Object): Entity to replace
- `NewEntity` (System.Object): Replacement entity

## Return Value

True if OldEntity is replaced by NewEntity, false if not

## Remarks

This method requires that the sketch be in edit mode.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Replace Sketch Relation (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Replace_Sketch_Relation_Example_VB.htm)
