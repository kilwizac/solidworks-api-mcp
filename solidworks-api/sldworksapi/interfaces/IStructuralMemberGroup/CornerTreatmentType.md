---
type: property
interface: IStructuralMemberGroup
member: CornerTreatmentType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [features]
readonly: false
---

# IStructuralMemberGroup.CornerTreatmentType

Gets and sets the type of corner treatment for this structural-member group.

## Signature

```csharp
System.Int32 CornerTreatmentType {get; set;}
```

## Return Value

Type of corner treatment as defined in swSolidworksWeldmentEndCondOptions_e

## Remarks

This property is only available when IStructuralMemberGroup::ApplyCornerTreatment is true.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Insert Structural Weldment (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Structural_Weldment_Example_CSharp.htm)
- [Insert Structural Weldment (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Structural_Weldment_Example_VBNET.htm)
- [Insert Structural Weldment (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Structural_Weldment_Example_VB.htm)

## See Also

- `IStructuralMemberGroup.MiterMergeCondition`
