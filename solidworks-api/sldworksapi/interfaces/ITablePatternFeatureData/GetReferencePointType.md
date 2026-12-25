---
type: method
interface: ITablePatternFeatureData
member: GetReferencePointType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [features]
---

# ITablePatternFeatureData.GetReferencePointType

Gets whether the table-driven pattern's reference point is a closed curve, a sketch point, or a vertex.

## Signature

```csharp
System.Int32 GetReferencePointType()
```

## Return Value

Type of reference point:
- 0 = closed curve
- 1 = sketch point
- 2 = vertex

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## Examples

- [Get Table-driven Pattern Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Table-driven_Pattern_Properties_Example_VB.htm)

## See Also

- `ITablePatternFeatureData.ReferencePoint`
