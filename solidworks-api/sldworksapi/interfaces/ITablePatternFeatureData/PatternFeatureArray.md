---
type: property
interface: ITablePatternFeatureData
member: PatternFeatureArray
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [features]
readonly: false
---

# ITablePatternFeatureData.PatternFeatureArray

Gets or sets the seed features used to create the table-driven pattern feature.

## Signature

```csharp
System.Object PatternFeatureArray {get; set;}
```

## Return Value

Array of the features used to create this table-driven pattern feature

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## Examples

- [Get Table-driven Pattern Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Table-driven_Pattern_Properties_Example_VB.htm)

## See Also

- `ITablePatternFeatureData.GetPatternFeatureCount`
- `ITablePatternFeatureData.IGetPatternFeatureArray`
- `ITablePatternFeatureData.ISetPatternFeatureArray`
