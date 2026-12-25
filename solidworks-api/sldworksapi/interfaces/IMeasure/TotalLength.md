---
type: property
interface: IMeasure
member: TotalLength
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [documents]
readonly: true
---

# IMeasure.TotalLength

Gets the total length of the two selected entities.

## Signature

```csharp
System.Double TotalLength {get;}
```

## Return Value

Total length of the two selected entities or -1 if this property is invalid for the selected entities

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Measure Selected Entities (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Measure_Selected_Entities_Example_CSharp.htm)
- [Measure Selected Entities (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Measure_Selected_Entities_Example_VBNET.htm)
- [Measure Selected Entities (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Measure_Selected_Entities_Example_VB.htm)

## See Also

- `IMeasure.Length`
- `IMeasure.LengthDecimalPlaces`
