---
type: interface
interface: ICornerMember
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [features]
---

# ICornerMember

Allows access to a corner member of a complex or two member structure system corner treatment feature.

## Availability

Listed as new in SOLIDWORKS 2023 SP0 by the release notes.

## Examples

See the ICornerManagementFolder examples.

## Accessors

- IComplexCornerTreatmentFeatureData::GetBodyTrimMembers and then cast to ICornerMember
- IComplexCornerTreatmentFeatureData::GetPlanarTrimMembers and then cast to ICornerMember
- IComplexCornerTreatmentFeatureData::GetTrimToolMember and then cast to ICornerMember
- ITwoMemberCornerTreatmentFeatureData::GetCornerGroupMembers and then cast to ICornerMember
