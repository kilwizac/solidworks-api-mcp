---
type: property
interface: IStructureSystemMemberProfile
member: ProfileStandard
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
readonly: false
---

# IStructureSystemMemberProfile.ProfileStandard

Gets the profile standard for this member profile.

## Signature

```csharp
System.String ProfileStandard {get; set;}
```

## Return Value

Weldment profile standard as defined in a weldment profile

## Remarks

This property overrides IProfileGroupFolder::ProfileStandard.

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
