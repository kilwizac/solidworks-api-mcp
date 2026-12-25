---
type: method
interface: IMeasure
member: Calculate
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [documents]
---

# IMeasure.Calculate

Measures the selected or specified entities.

## Signature

```csharp
System.Boolean Calculate(System.Object Entities)
```

## Parameters

- `Entities` (System.Object): Array of entities to measure; if NULL, then this method measures the selected entities

## Return Value

True if the specified or selected entities are valid types and combination, false if not

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Measure Selected Entities (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Measure_Selected_Entities_Example_CSharp.htm)
- [Measure Selected Entities (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Measure_Selected_Entities_Example_VBNET.htm)
- [Measure Selected Entities (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Measure_Selected_Entities_Example_VB.htm)
