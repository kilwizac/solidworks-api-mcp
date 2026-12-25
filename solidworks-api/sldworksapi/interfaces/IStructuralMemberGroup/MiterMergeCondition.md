---
type: property
interface: IStructuralMemberGroup
member: MiterMergeCondition
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features]
readonly: false
---

# IStructuralMemberGroup.MiterMergeCondition

Get or set whether to merge miter trimmed bodies in this structural-member group.

## Signature

```csharp
System.Boolean MiterMergeCondition {get; set;}
```

## Return Value

True to merge miter trimmed bodies, false to not

## Remarks

This property is only available when IStructuralMemberGroup::CornerTreatmentType is swSolidworksWeldmentEndCondOptions_e.swEndConditionMiter.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Merge Miter Trimmed Bodies (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Merge_Miter_Trimmed_Bodies_Example_CSharp.htm)
- [Merge Miter Trimmed Bodies (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Merge_Miter_Trimmed_Bodies_Example_VBNET.htm)
- [Merge Miter Trimmed Bodies (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Merge_Miter_Trimmed_Bodies_Example_VB.htm)

## See Also

- `IStructuralMemberGroup.ApplyCornerTreatment`
