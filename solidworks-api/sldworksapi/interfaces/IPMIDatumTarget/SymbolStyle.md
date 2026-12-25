---
type: property
interface: IPMIDatumTarget
member: SymbolStyle
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
readonly: false
---

# IPMIDatumTarget.SymbolStyle

Gets the symbol style of this PMI datum target.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Int32 SymbolStyle {get; set;}
```

## Return Value

Symbol style as defined in swPMIDatumTargetSymbolStyle_e

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## Examples

See the IAnnotation::GetPMIData example.
