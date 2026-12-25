---
type: interface
interface: IPMIGtolData
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
---

# IPMIGtolData

Allows access to the Product and Manufacturing Information (PMI) for a Gtol annotation in a STEP 242 model.

## Remarks

This interface is valid only if IAnnotation::GetPMIType returns swPMIType_e.swPMIType_GTol.

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IAnnotation::GetPMIData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAnnotation~GetPMIData.html)

## See Also

- `IPMIDatumData`
- `IPMIDimensionData`
