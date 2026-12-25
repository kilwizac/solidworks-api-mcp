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

Listed as new in SOLIDWORKS 2019 SP0 by the release notes.

## Examples

See the IAnnotation::GetPMIData example.

## See Also

- `IPMIDatumData`
- `IPMIGtolData`

## Accessors

- `IAnnotation.GetPMIData`
