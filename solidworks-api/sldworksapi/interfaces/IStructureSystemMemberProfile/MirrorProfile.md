---
type: property
interface: IStructureSystemMemberProfile
member: MirrorProfile
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
readonly: false
---

# IStructureSystemMemberProfile.MirrorProfile

Gets and sets whether to flip the profile of this member about an axis.

## Signature

```csharp
System.Boolean MirrorProfile {get; set;}
```

## Return Value

True to flip the profile of the member about an axis, false to not

## Remarks

Use IStructureSystemMemberProfile::ProfileMirrorType to specify either the horizontal or vertical axis about which to flip the member profile.

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30
