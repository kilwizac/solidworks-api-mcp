---
type: method
interface: ISketchRelation
member: GetEntitiesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [sketches]
---

# ISketchRelation.GetEntitiesCount

Gets the number of entities associated with this sketch relation.

## Signature

```csharp
System.Int32 GetEntitiesCount()
```

## Return Value

Number of entities for this sketch relation

## Remarks

Call this method before calling ISketchRelation::IGetDefinitionEntities, ISketchRelation::IGetEntities, or ISketchRelation::IGetEntitiesType to determine the size of array for the entities or types of entities associated with the sketch relation.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Replace Sketch Relation (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Replace_Sketch_Relation_Example_VB.htm)
