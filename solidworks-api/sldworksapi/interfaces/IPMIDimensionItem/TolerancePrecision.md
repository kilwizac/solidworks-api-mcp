---
type: property
interface: IPMIDimensionItem
member: TolerancePrecision
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
readonly: false
---

# IPMIDimensionItem.TolerancePrecision

Gets the tolerance precision of this PMI dimension item.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Int32 TolerancePrecision {get; set;}
```

## Return Value

Tolerance precision

## Remarks

This property is valid only if IPMIDimensionItem::TolType does not return swTolType_e.swTolNONE.

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IAnnotation::GetPMIData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAnnotation~GetPMIData.html)

## See Also

- `IPMIDimensionItem.TolType`
- `IPMIDimensionItem.Unit`
