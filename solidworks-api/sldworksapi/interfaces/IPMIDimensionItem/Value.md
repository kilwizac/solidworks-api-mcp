---
type: property
interface: IPMIDimensionItem
member: Value
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
readonly: false
---

# IPMIDimensionItem.Value

Gets the primary value of this PMI dimension item.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Double Value {get; set;}
```

## Return Value

Primary value of this PMI dimension item

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IAnnotation::GetPMIData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAnnotation~GetPMIData.html)

## See Also

- `IPMIDimensionItem.ValuePrecision`
- `IPMIDimensionItem.Unit`
