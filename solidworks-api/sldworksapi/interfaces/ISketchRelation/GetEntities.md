---
type: method
interface: ISketchRelation
member: GetEntities
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [sketches]
---

# ISketchRelation.GetEntities

Gets the entities associated with this sketch relation.

## Signature

```csharp
System.Object GetEntities()
```

## Return Value

Array of entities for this sketch relation

## Remarks

When you create a sketch relation, an internal entity may also be created to define that sketch relation. For example, if you add a sketch relation by specifying or selecting a point and an edge, a sketch segment may be created. If this happens, then ISketchRelation::GetEntities and ISketchRelation::IGetEntities return the point and sketch segment. To get the actual entities used to define the sketch relation, call ISketchRelation::GetDefinitionEntities or ISketchRelation::IGetDefinitionEntities.

Because some of the objects may be NULL, you should check for this before accessing them. You should deallocate any dynamically allocated memory.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Replace Sketch Relation (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Replace_Sketch_Relation_Example_VB.htm)
- [Get Sketch Relations (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Relations_Example_VB.htm)
- [Get Sketch Relations (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Relations_Example_VBNET.htm)
- [Get Sketch Relations (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Relations_Example_CSharp.htm)

## See Also

- `ISketchRelation.GetEntitiesCount`
