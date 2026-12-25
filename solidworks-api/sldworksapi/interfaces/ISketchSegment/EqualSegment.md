---
type: method
interface: ISketchSegment
member: EqualSegment
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [sketches]
---

# ISketchSegment.EqualSegment

Divides this sketch segment into equally spaced sketch segments or points.

## Signature

```csharp
System.Boolean EqualSegment(System.Int32 SketchType, System.Int32 SegmentPoints)
```

## Parameters

- `SketchType` (System.Int32): Type of entity with which to divide this sketch segment as defined in swSketchSegmentType_e
- `SegmentPoints` (System.Int32): 2 <= Number of sketchType entities into which to divide this sketch segment <= 100

## Return Value

True if successful, false if not

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Divide Sketch Segment (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Divide_Sketch_Segment_Example_VB.htm)
- [Divide Sketch Segment (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Divide_Sketch_Segment_Example_VBNET.htm)
- [Divide Sketch Segment (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Divide_Sketch_Segment_Example_CSharp.htm)
