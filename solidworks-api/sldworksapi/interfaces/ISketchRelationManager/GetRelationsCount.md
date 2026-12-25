---
type: method
interface: ISketchRelationManager
member: GetRelationsCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [sketches]
---

# ISketchRelationManager.GetRelationsCount

Gets the number of sketch relations in the sketch based on the specified filter.

## Signature

```csharp
System.Int32 GetRelationsCount(System.Int32 Filter)
```

## Parameters

- `Filter` (System.Int32): Sketch relation as defined in swSketchRelationFilterType_e

## Return Value

Number of sketch relations

## Remarks

Call this method before calling ISketchRelationManager::IAddRelation and ISketchRelationManager::IGetRelations to get the size of the array for that method.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Replace Sketch Relation (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Replace_Sketch_Relation_Example_VB.htm)

## See Also

- `ISketchRelationManager.AddRelation`
- `ISketchRelationManager.GetRelations`
