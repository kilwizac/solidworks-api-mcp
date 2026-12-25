---
type: interface
interface: IPMIDimensionItem
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
---

# IPMIDimensionItem

Allows access to a Product and Manufacturing Information (PMI) dimension item.

## Remarks

This API does not yet support the fit tolerance information typically associated with shafts in holes, such as classification, hole fit, and shaft fit.

If IPMIDimensionItem::TolType returns swTolType_e:
- swTolFIT
- swTolFITTOLONLY
- swTolFITWITHTOL

then no classfication, hole fit, or shaft fit data is available through this API.

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IAnnotation::GetPMIData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAnnotation~GetPMIData.html)

## Accessors

- `IPMIDimensionData.GetDimensionItemAtIndex`
