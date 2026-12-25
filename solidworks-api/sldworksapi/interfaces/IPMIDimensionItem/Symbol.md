---
type: property
interface: IPMIDimensionItem
member: Symbol
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
readonly: false
---

# IPMIDimensionItem.Symbol

Gets the dimension symbols for this PMI dimension item.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Int32 Symbol {get; set;}
```

## Return Value

Array of dimension symbols as defined in swDimensionSymbol_e

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IAnnotation::GetPMIData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAnnotation~GetPMIData.html)
