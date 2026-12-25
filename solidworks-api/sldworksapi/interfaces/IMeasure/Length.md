---
type: property
interface: IMeasure
member: Length
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [documents]
readonly: true
---

# IMeasure.Length

Gets the length of the selected entity.

## Signature

```csharp
System.Double Length {get;}
```

## Return Value

Length of the selected entity or -1 if this property is invalid for the selected entity

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Measure Selected Entities (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Measure_Selected_Entities_Example_CSharp.htm)
- [Measure Selected Entities (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Measure_Selected_Entities_Example_VBNET.htm)
- [Measure Selected Entities (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Measure_Selected_Entities_Example_VB.htm)

## See Also

- `IMeasure.LengthDecimalPlaces`
- `IMeasure.TotalLength`
