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

Listed as new in SOLIDWORKS 2019 SP0 by the release notes.

## Examples

See the IAnnotation::GetPMIData example.

## See Also

- `IPMIDatumData`
- `IPMIDimensionData`

## Accessors

- `IAnnotation.GetPMIData`
