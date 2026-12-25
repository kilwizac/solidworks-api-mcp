---
type: property
interface: IStructureSystemMemberProfile
member: ProfileAlignmentType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
readonly: false
---

# IStructureSystemMemberProfile.ProfileAlignmentType

Gets and sets the axis of alignment for this member profile.

## Signature

```csharp
System.Int32 ProfileAlignmentType {get; set;}
```

## Return Value

Profile alignment type as defined by swStructureProfileAlignmentType_e

## Remarks

This property is valid only if IStructureSystemMemberProfile::ProfileAlignmentObject is set.

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30
