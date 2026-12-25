---
type: method
interface: IStructureSystemSplitMember
member: GetSplitReferences
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
---

# IStructureSystemSplitMember.GetSplitReferences

Gets the entities used to split this structure system split member.

## Signature

```csharp
System.Object GetSplitReferences()
```

## Return Value

Array of one or more references, e.g.:
- IFace2
- IRefPlane
- IFeature (i.e., another structure system member)

## Remarks

This method is valid only if IStructureSystemSplitMember::MemberType is set to swStructureSplitMemberType_e.swStructureSplitMember_Reference.

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30
