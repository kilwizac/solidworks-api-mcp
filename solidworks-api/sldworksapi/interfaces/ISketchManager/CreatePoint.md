---
type: method
interface: ISketchManager
member: CreatePoint
returns: SketchPoint
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [sketches]
---

# ISketchManager.CreatePoint

Creates a sketch point in the active 2D or 3D sketch.

## Signature

```csharp
SketchPoint CreatePoint(System.Double X, System.Double Y, System.Double Z)
```

## Parameters

- `X` (System.Double): X location of the point
- `Y` (System.Double): Y location of the point
- `Z` (System.Double): Z location of the point; ignored for 2D sketches

## Return Value

Newly created sketch point

## Remarks

This method creates a point in the active 2D or 3D sketch. If a sketch is not active, the point is not created and NULL is returned. Use ISketchManager::ActiveSketch to check to see if the sketch is active.

ISketchManager::AddToDB and ISketchManager::DisplayWhenAdded increase performance during entity creation by adding entities directly to the SOLIDWORKS database. ISketchManager::AddToDB also avoids inferencing.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Create Sketch Point (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Sketch_Point_Example_VB.htm)
- [Create Sketch Point (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Sketch_Point_Example_VBNET.htm)
- [Create Sketch Point (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Sketch_Point_Example_CSharp.htm)
