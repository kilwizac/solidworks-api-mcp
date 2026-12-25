---
type: property
interface: IStructureSystemSplitMember
member: NumberofSplitInstances
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
readonly: false
---

# IStructureSystemSplitMember.NumberofSplitInstances

Gets the number of instances in this dimension split member.

## Signature

```csharp
System.Int32 NumberofSplitInstances {get; set;}
```

## Return Value

Number of instances

## Remarks

This property is valid only for IStructureSystemSplitMember::DimensionType set to swSplitMemberDimensionType_e.swSplitMemberDimensionType_Instance.

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30
