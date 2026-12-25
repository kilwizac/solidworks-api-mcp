---
type: method
interface: IStructuralMemberFeatureData
member: GetSketchSegments
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features, sketches]
---

# IStructuralMemberFeatureData.GetSketchSegments

Gets the sketch segments that define the path of the specified structural member body.

## Signature

```csharp
System.Object GetSketchSegments(Body2 PBodyIn)
```

## Parameters

- `PBodyIn` (Body2): IBody2 whose path sketch segments to get

## Return Value

Array of ISketchSegments

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Get Structural Member Body Sketch Segments (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Structural_Member_Body_Sketch_Segments_Example_VB.htm)
- [Get Structural Member Body Sketch Segments (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Structural_Member_Body_Sketch_Segments_Example_VBNET.htm)
- [Get Structural Member Body Sketch Segments (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Structural_Member_Body_Sketch_Segments_Example_CSharp.htm)
