---
type: method
interface: IModelDoc2
member: GetActiveSketch2
returns: System.Object
docset: sldworksapi
deprecated: true
since_version: 2007 SP0
categories: [core, documents, sketches, ui]
---

# IModelDoc2.GetActiveSketch2

Obsolete. Superseded by SketchManager::ActiveSketch.

## Signature

```csharp
System.Object GetActiveSketch2()
```

## Return Value

Active sketch

## Remarks

Before you can use this method, you must select and activate a sketch. You can use IModelDocExtension::SelectByID2 to select a sketch and ISketchManager::InsertSketch to make the sketch active.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Dynamically Mirror Sketch Entities (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Dynamically_Mirror_Sketch_Entities_Example_VB.htm)
- [Find Outside Edges of Face (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Find_Outside_Edges_of_Face_Example_VB.htm)
- [Get Length of Spline or Elliptical Edge (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Length_of_Spline_or_Elliptical_Edge_Example_VB.htm)
- [Get Sketch Points and Their Persistent IDs (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Points_and_Their_Persistent_IDs_Example_VB.htm)
- [Rename Active Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Rename_Active_Sketch_Example_VB.htm)
- [Transform Coordinates from Sketch to Model Space (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Transform_Coordinates_from_Sketch_to_Model_Space_Example_VB.htm)

## See Also

- `IModelDoc2.IGetActiveSketch2`
