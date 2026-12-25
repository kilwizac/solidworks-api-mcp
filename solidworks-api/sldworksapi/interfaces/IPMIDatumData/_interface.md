---
type: interface
interface: IPMIDatumData
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
---

# IPMIDatumData

Allows access to the Product and Manufacturing Information (PMI) for a datum annotation in a STEP 242 model.

## Remarks

This interface is valid only if IAnnotation::GetPMIType returns swPMIType_e.swPMIType_Datum.

## Availability

Listed as new in SOLIDWORKS 2019 SP0 by the release notes.

## Examples

See the IAnnotation::GetPMIData example.

## See Also

- `IPMIDimensionData`
- `IPMIGtolData`

## Accessors

- `IAnnotation.GetPMIData`
