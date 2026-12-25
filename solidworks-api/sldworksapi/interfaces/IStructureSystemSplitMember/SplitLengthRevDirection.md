---
type: property
interface: IStructureSystemSplitMember
member: SplitLengthRevDirection
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
readonly: false
---

# IStructureSystemSplitMember.SplitLengthRevDirection

Gets and sets whether to reverse the direction of the length of this dimension split member.

## Signature

```csharp
System.Boolean SplitLengthRevDirection {get; set;}
```

## Return Value

True to reverse the direction of the length, false to not

## Remarks

This property is valid only for IStructureSystemSplitMember::DimensionType set to swSplitMemberDimensionType_e.swSplitMemberDimensionType_SplitLength.

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30
