---
type: property
interface: IStructuralMemberGroup
member: MergeArcSegmentBodies
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features]
readonly: false
---

# IStructuralMemberGroup.MergeArcSegmentBodies

Gets or sets whether to merge arc segment bodies with adjacent bodies in this structural-member group.

## Signature

```csharp
System.Boolean MergeArcSegmentBodies {get; set;}
```

## Return Value

True to merge arc segment bodies with adjacent bodies, false to not

## Remarks

This property is valid for curved entities only. The arc segment and adjacent bodies must be tangent to merge.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Merge Arc Segment Bodies With Adjacent Bodies (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Merge_Arc_Segment_Bodies_With_Adjacent_Bodies_Example_CSharp.htm)
- [Merge Arc Segment Bodies With Adjacent Bodies (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Merge_Arc_Segment_Bodies_With_Adjacent_Bodies_Example_VBNET.htm)
- [Merge Arc Segment Bodies With Adjacent Bodies (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Merge_Arc_Segment_Bodies_With_Adjacent_Bodies_Example_VB.htm)
