---
type: interface
interface: IPMIDimensionData
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
---

# IPMIDimensionData

Allows access to the Product and Manufacturing Information (PMI) for a dimension annotation in a STEP 242 model.

## Remarks

This interface is valid only if IAnnotation::GetPMIType returns swPMIType_e.swPMIType_Dimension.

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IAnnotation::GetPMIData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAnnotation~GetPMIData.html)

## See Also

- `IPMIDatumData`
- `IPMIGtolData`
