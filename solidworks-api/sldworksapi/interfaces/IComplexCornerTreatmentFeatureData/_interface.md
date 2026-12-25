---
type: interface
interface: IComplexCornerTreatmentFeatureData
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [features]
---

# IComplexCornerTreatmentFeatureData

Allows access to a complex corner treatment feature of a structure system.

## Remarks

This interface is:
- derived from ICornerTreatmentFeatureData.
- valid only if ICornerTreatmentFeatureData::IgnoreCornerTreatment is false.

A complex corner is the position in a structure system where three or more members intersect.

In the SOLIDWORKS Design user interface, the Complex Corner PropertyManager contains five lists that you can manage using the APIs in this interface and elsewhere:
- Corner groups
- Trim tool member
- Body trim members
- Planar trim members
- User defined trim faces

You can assign one member as a trim tool and use it to add or remove material from adjacent members. Other members are trimmed based on their designated trim orders and positions with respect to touching members.

For more information, see:
- SOLIDWORKS Design user-interface help > Weldments and Structure System > Structure System > Corner Management > Trimming Complex Corners
- SOLIDWORKS Design user-interface help > Weldments and Structure System > Structure System > Corner Management > Examples of Complex Corner Management
- SOLIDWORKS Design user-interface help > Weldments and Structure System > Structure System > Complex Corner PropertyManager

## Availability

SOLIDWORKS 2023 SP0 and later

## Examples

- [ICornerManagementFolder](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ICornerManagementFolder.html)
