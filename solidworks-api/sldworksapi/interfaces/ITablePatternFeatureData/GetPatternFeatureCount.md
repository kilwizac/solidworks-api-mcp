---
type: method
interface: ITablePatternFeatureData
member: GetPatternFeatureCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [features]
---

# ITablePatternFeatureData.GetPatternFeatureCount

Gets the number of distinct seed features used to create this table-driven pattern feature.

## Signature

```csharp
System.Int32 GetPatternFeatureCount()
```

## Return Value

Number of distinct seed features used to create this table-driven pattern

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## Examples

- [Get Table-driven Pattern Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Table-driven_Pattern_Properties_Example_VB.htm)

## See Also

- `ITablePatternFeatureData.IGetPatternFeatureArray`
- `ITablePatternFeatureData.ISetPatternFeatureArray`
- `ITablePatternFeatureData.PatternFeatureArray`
