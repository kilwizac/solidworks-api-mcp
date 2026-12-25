---
type: property
interface: IStructureSystemMemberProfile
member: ProfileAlignmentAngle
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
readonly: false
---

# IStructureSystemMemberProfile.ProfileAlignmentAngle

Gets and sets the angle of alignment between this member profile and a specified entity.

## Signature

```csharp
System.Double ProfileAlignmentAngle {get; set;}
```

## Return Value

Alignment angle in radians

## Remarks

The angle is measured between an axis of the profile member as defined by IStructureSystemMemberProfile::ProfileAlignmentType and an entity specified by IStructureSystemMemberProfile::ProfileAlignmentObject.

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30
