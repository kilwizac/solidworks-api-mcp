---
type: property
interface: IMeasure
member: IsPerpendicular
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [documents]
readonly: true
---

# IMeasure.IsPerpendicular

Gets whether the two selected entities are perpendicular.

## Signature

```csharp
System.Boolean IsPerpendicular {get;}
```

## Return Value

True if the two selected entities are perpendicular, false if not

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Measure Selected Entities (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Measure_Selected_Entities_Example_CSharp.htm)
- [Measure Selected Entities (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Measure_Selected_Entities_Example_VBNET.htm)
- [Measure Selected Entities (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Measure_Selected_Entities_Example_VB.htm)

## See Also

- `IMeasure.IsConcentricSpheres`
- `IMeasure.IsIntersect`
- `IMeasure.IsParallel`
