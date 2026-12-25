---
type: method
interface: ISketchManager
member: CreateLine
returns: SketchSegment
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [sketches]
---

# ISketchManager.CreateLine

Creates a sketch line in the currently active 2D or 3D sketch.

## Signature

```csharp
SketchSegment CreateLine(System.Double X1, System.Double Y1, System.Double Z1, System.Double X2, System.Double Y2, System.Double Z2)
```

## Parameters

- `X1` (System.Double): X coordinate of the line start point
- `Y1` (System.Double): Y coordinate of the line start point
- `Z1` (System.Double): Z coordinate of the line start point
- `X2` (System.Double): X coordinate of the line end point
- `Y2` (System.Double): Y coordinate of the line end point
- `Z2` (System.Double): Z coordinate of the line end point

## Return Value

Sketch segment for the line

## Remarks

If a sketch is not active, then the line is not created and NULL is returned. You can check for an active sketch using the ISketchManager::ActiveSketch function.

ISketchManager::AddToDB and ISketchManager::DisplayWhenAdded increase performance during entity creation by adding entities directly to the SOLIDWORKS database. ISketchManager::AddToDB also avoids inferencing.

When this method is used with a drawing document, this method creates the line relative to the active drawing view, IDrawingDoc::ActiveDrawingView or IDrawingDoc::IActiveDrawingView.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Create Section View and Get Some Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Section_View_and_Get_Some_Data_Example_VBNET.htm)
- [Create Section View and Get Some Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Section_View_at_Specified_Location_Example_VB.htm)
- [Create Section View and Get Some Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Section_View_and_Get_Some_Data_Example_CSharp.htm)
