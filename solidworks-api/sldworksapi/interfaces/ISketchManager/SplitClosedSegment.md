---
type: method
interface: ISketchManager
member: SplitClosedSegment
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [sketches]
---

# ISketchManager.SplitClosedSegment

Splits the selected closed sketch segment into two sketch segments.

## Signature

```csharp
System.Object SplitClosedSegment(System.Double X1, System.Double Y1, System.Double Z1, System.Double X2, System.Double Y2, System.Double Z2)
```

## Parameters

- `X1` (System.Double): X coordinate of first point
- `Y1` (System.Double): Y coordinate of first point
- `Z1` (System.Double): Z coordinate of first point
- `X2` (System.Double): X coordinate of second point
- `Y2` (System.Double): Y coordinate of second point
- `Z2` (System.Double): Z coordinate of second point

## Return Value

Array of sketch segments of the now split formerly closed sketch skegment

## Remarks

Before calling this method, be sure to disable snapping by either:
- De-selecting System Options > Sketch > Relations/Snaps > Enable snapping

- or -

- Calling ISldWorks::SetUserPreferenceToggle(swUserPreferenceToggle_e.swSketchInference, false).

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Split Closed Sketch Segment (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Split_Closed_Sketch_Segment_Example_VB.htm)
- [Split Closed Sketch Segment (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Split_Closed_Sketch_Segment_Example_VBNET.htm)
- [Split Closed Sketch Segment (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Split_Closed_Sketch_Segment_Example_CSharp.htm)

## See Also

- `ISketchManager.SplitOpenSegment`
