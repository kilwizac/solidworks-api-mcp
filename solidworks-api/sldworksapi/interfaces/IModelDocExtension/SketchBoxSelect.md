---
type: method
interface: IModelDocExtension
member: SketchBoxSelect
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [core, selections, sketches, ui]
---

# IModelDocExtension.SketchBoxSelect

Box selects all of the entities in a sketch within the specified coordinates of the selection box.

## Signature

```csharp
System.Boolean SketchBoxSelect(System.Double FirstPtX, System.Double FirstPtY, System.Double FirstPtZ, System.Double SecondPtX, System.Double SecondPtY, System.Double SecondPtZ)
```

## Parameters

- `FirstPtX` (System.Double): x coordinate of the first corner of the box
- `FirstPtY` (System.Double): y coordinate of the first corner of the box
- `FirstPtZ` (System.Double): z coordinate of the first corner of the box
- `SecondPtX` (System.Double): x coordinate of the opposite diagonal corner of the box
- `SecondPtY` (System.Double): y coordinate of the opposite diagonal corner of the box
- `SecondPtZ` (System.Double): z coordinate of the opposite diagonal corner of the box

## Return Value

True if the sketch entities lying in the specified coordinates are box-selected, false if not

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Box Select a Sketch (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Box_Select_a_Sketch_Example_VBNET.htm)
- [Box Select a Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Box_Select_a_Sketch_Example_VB.htm)
- [Box Select a Sketch (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Box_Select_a_Sketch_Example_CSharp.htm)
