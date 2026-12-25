---
type: method
interface: ISketchManager
member: SketchUseEdge
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2005 SP0
categories: [geometry, sketches]
---

# ISketchManager.SketchUseEdge

Obsolete. Superseded by ISketchManager::SketchUseEdge2.

## Signature

```csharp
System.Boolean SketchUseEdge(System.Boolean Chain)
```

## Parameters

- `Chain` (System.Boolean): True if to convert the entire chain of entities, false to convert only the selected sketch entities (see Remarks)

## Return Value

True if the sketch entities are created, false if not

## Remarks

Specifying true for the Chain argument converts the selected entity and any other entities that belong to the same contour or chain (contiguous, geometric entities like edges) on a sketch plane.

To display all sketch relations symbols, set IModelDoc2::SetUserPreferenceToggle swViewSketchRelations to true, which can adversely affect performance. To hide all sketch relation symbols, set IModelDoc2::SetUserPreferenceToggle swViewSketchRelations to false, which can improve performance and was the default setting prior to SOLIDWORKS 2005.

See IModelDoc2::SketchOffsetEntities2 method for similar functionality.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Insert Sheet Metal Edge Flange (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Sheet_Metal_Edge_Flange_Example_VB.htm)
- [Offset Selected Edges in Active Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Offset_Selected_Edges_in_Active_Sketch_Example_VB.htm)
