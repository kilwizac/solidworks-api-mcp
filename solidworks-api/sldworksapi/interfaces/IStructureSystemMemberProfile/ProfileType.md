---
type: property
interface: IStructureSystemMemberProfile
member: ProfileType
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
readonly: false
---

# IStructureSystemMemberProfile.ProfileType

Gets the profile type for this member profile.

## Signature

```csharp
System.String ProfileType {get; set;}
```

## Return Value

Weldment profile type as defined in a weldment profile

## Remarks

This property:
- is valid only if a IStructureSystemMemberProfile::ProfileStandard is set.
- overrides IProfileGroupFolder::ProfileType.

Specify this property using strings found in:
- SOLIDWORKS-supplied weldment profile (*.sldlfp) from install_dir\lang\lang_name\weldment profiles
  - or -
- custom weldment profile (*.sldlfp); see the SOLIDWORKS Help for details about custom weldment profiles

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30

## Examples

See the ICornerManagementFolder examples.

See the IPrimaryMemberFacePlaneIntersectionFeatureData examples.

See the IPrimaryMemberPointLengthFeatureData examples.

See the IPrimaryMemberPathSegmentFeatureData examples.

See the IPrimaryMemberRefPlaneFeatureData examples.
