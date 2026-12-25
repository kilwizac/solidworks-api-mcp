---
type: method
interface: ITwoMemberCornerTreatmentFeatureData
member: SwapMembers
returns: void
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [features]
---

# ITwoMemberCornerTreatmentFeatureData.SwapMembers

Assigns the trim tool functionality to the other member of this two member corner treatment feature.

## Signature

```csharp
void SwapMembers()
```

## Remarks

The first member appearing in the corner group members list in the user interface is assigned the trim tool function. Use this method to re-assign the trim tool function to the second member.

This method is valid only if ITwoMemberCornerTreatmentFeatureData::CornerTreatmentTrimType is set to swCornerTreatmentTrimType_e.:
- swCornerTreatmentTrim_BodyTrim

- or -

- swCornerTreatmentTrim_PlanarTrim

## Availability

SOLIDWORKS 2023 SP0 and later

## Examples

- [ICornerManagementFolder](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ICornerManagementFolder.html)
