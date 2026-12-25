---
type: property
interface: IPMIDimensionItem
member: MinVariation
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
readonly: false
---

# IPMIDimensionItem.MinVariation

Gets the minimum variation of tolerance for this PMI dimension item.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Double MinVariation {get; set;}
```

## Return Value

Minimum variation of tolerance

## Remarks

This property is valid only if IPMIDimensionItem::TolType returns swTolType_e:
- swTolBILAT
- swTolLIMIT
- swTolFITWITHTOL
- swTolFITTOLONLY

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IAnnotation::GetPMIData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAnnotation~GetPMIData.html)

## See Also

- `IPMIDimensionItem.Unit`
- `IPMIDimensionItem.TolerancePrecision`
