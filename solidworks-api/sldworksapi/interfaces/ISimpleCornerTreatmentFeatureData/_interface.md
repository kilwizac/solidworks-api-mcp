---
type: interface
interface: ISimpleCornerTreatmentFeatureData
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [features]
---

# ISimpleCornerTreatmentFeatureData

Allows access to a simple corner treatment feature of a structure system.

## Remarks

This interface is:
- derived from ICornerTreatmentFeatureData.
- valid only if ICornerTreatmentFeatureData::IgnoreCornerTreatment is false.

A simple corner is the position in a structure system where the ends of two members meet either in a body trim or a planar trim fashion.

In the SOLIDWORKS Design user interface, the Simple Corner PropertyManager contains two lists that you can manage using the APIs in this interface and elsewhere:
- Corner groups
- User defined trim faces

For more information, see:
- SOLIDWORKS Design user-interface help > Weldments and Structure System > Structure System > Corner Management > Editing Simple Corners
- SOLIDWORKS Design user-interface help > Weldments and Structure System > Structure System > Simple Corner PropertyManager

## Availability

SOLIDWORKS 2023 SP0 and later

## Examples

- [ICornerManagementFolder](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ICornerManagementFolder.html)
