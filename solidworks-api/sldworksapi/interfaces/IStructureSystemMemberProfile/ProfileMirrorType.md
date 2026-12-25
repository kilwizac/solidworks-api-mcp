---
type: property
interface: IStructureSystemMemberProfile
member: ProfileMirrorType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
readonly: false
---

# IStructureSystemMemberProfile.ProfileMirrorType

Gets and sets the axis about which to flip this member profile.

## Signature

```csharp
System.Int32 ProfileMirrorType {get; set;}
```

## Return Value

Axis about which to flip this member profile as defined by swStructureProfileMirrorType_e

## Remarks

This property is valid only if IStructureSystemMemberProfile::MirrorProfile is true.

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30
