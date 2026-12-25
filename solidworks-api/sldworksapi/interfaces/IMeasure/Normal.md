---
type: property
interface: IMeasure
member: Normal
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [documents]
readonly: true
---

# IMeasure.Normal

Gets the normal distance (normal to the selected plane) between the selected face and plane.

## Signature

```csharp
System.Double Normal {get;}
```

## Return Value

Normal distance between the selected face and plane or -1 if this property is invalid for the selected entities

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Measure Selected Entities (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Measure_Selected_Entities_Example_CSharp.htm)
- [Measure Selected Entities (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Measure_Selected_Entities_Example_VBNET.htm)
- [Measure Selected Entities (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Measure_Selected_Entities_Example_VB.htm)

## See Also

- `IMeasure.NormalDistance`
