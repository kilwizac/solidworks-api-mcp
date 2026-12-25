---
type: property
interface: IProfileGroupFolder
member: ProfileType
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
readonly: true
---

# IProfileGroupFolder.ProfileType

Gets the profile type for this member profile group.

## Signature

```csharp
System.String ProfileType {get;}
```

## Return Value

Weldment profile type as defined in a weldment profile

## Remarks

This property:
- is valid only if a IProfileGroupFolder::ProfileStandard is set.
- may be overridden by IStructureSystemMemberProfile::ProfileType for individual members.

Specify this property using strings found in:
- SOLIDWORKS-supplied weldment profile (*.sldlfp) from install_dir\lang\lang_name\weldment profiles
  - or -
- custom weldment profile (*.sldlfp); see the SOLIDWORKS Help for details about custom weldment profiles

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30
