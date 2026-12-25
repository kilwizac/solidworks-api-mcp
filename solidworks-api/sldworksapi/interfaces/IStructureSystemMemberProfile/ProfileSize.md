---
type: property
interface: IStructureSystemMemberProfile
member: ProfileSize
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
readonly: false
---

# IStructureSystemMemberProfile.ProfileSize

Gets the profile size for this member profile.

## Signature

```csharp
System.String ProfileSize {get; set;}
```

## Return Value

Weldment profile size as defined in a weldment profile

## Remarks

This property:
- is valid only if a IStructureSystemMemberProfile::ProfileType is set.
- overrides IProfileGroupFolder::ProfileSize.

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
