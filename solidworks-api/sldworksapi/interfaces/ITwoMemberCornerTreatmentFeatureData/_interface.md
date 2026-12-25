---
type: interface
interface: ITwoMemberCornerTreatmentFeatureData
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [features]
---

# ITwoMemberCornerTreatmentFeatureData

Allows access to a two member corner treatment feature of a structure system.

## Remarks

This interface is:
- derived from ICornerTreatmentFeatureData.
- valid only if ICornerTreatmentFeatureData::IgnoreCornerTreatment is false.

A two member corner is the position in a structure system where two members intersect. You can assign one member as a trim tool and use it to add or remove material from the other member. The trim tool member may be assigned to either member in a planar or body trim type.

In the SOLIDWORKS Design user interface, the Two member Corner PropertyManager contains three lists that you can manage using the APIs in this interface and elsewhere:
- Corner groups
- Corner group members
- Miter trim plane point

For more information, see:
- SOLIDWORKS Design user-interface help > Weldments and Structure System > Structure System > Corner Management
- SOLIDWORKS Design user-interface help > Weldments and Structure System > Structure System > Two Member PropertyManager

## Availability

SOLIDWORKS 2023 SP0 and later

## Examples

- [ICornerManagementFolder](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ICornerManagementFolder.html)
