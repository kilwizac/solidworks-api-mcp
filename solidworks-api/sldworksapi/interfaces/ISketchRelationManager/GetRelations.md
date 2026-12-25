---
type: method
interface: ISketchRelationManager
member: GetRelations
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [sketches]
---

# ISketchRelationManager.GetRelations

Gets all of the sketch relations in the sketch based on the specified filter.

## Signature

```csharp
System.Object GetRelations(System.Int32 Filter)
```

## Parameters

- `Filter` (System.Int32): Sketch relation as defined in swSketchRelationFilterType_e

## Return Value

Array of sketch relations

## Remarks

Because some of the objects may be NULL, you should check for this before accessing them. You should deallocate on any dynamically allocated memory.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Replace Sketch Relation (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Replace_Sketch_Relation_Example_VB.htm)
- [Get Sketch Relations (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Relations_Example_VB.htm)
- [Get Sketch Relations (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Relations_Example_VBNET.htm)
- [Get Sketch Relations (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Relations_Example_CSharp.htm)

## See Also

- `ISketchRelationManager.IGetRelations`
- `ISketchRelationManager.GetRelationsCount`
