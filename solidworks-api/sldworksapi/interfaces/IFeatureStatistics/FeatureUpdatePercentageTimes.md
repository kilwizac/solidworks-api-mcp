---
type: property
interface: IFeatureStatistics
member: FeatureUpdatePercentageTimes
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [features]
readonly: true
---

# IFeatureStatistics.FeatureUpdatePercentageTimes

Gets the percentages of time it takes to update (rebuild) each feature in a part document relative to the total time it takes to update all features in that part document.

## Signature

```csharp
System.Object FeatureUpdatePercentageTimes {get;}
```

## Return Value

Array of percentages of time it takes to update (rebuild) each feature in a part document relative to the total time it takes to update all features in that part document

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get Part's Feature Statistics (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Part's_Feature_Statistics_Example_VBNET.htm)
- [Get Part's Feature Statistics (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Part's_Feature_Statistics_Example_VB.htm)
- [Get Part's Feature Statistics (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Part's_Feature_Statistics_Example_CSharp.htm)

## See Also

- `IFeatureStatistics.FeatureUpdateTimes`
- `IFeatureStatistics.TotalRebuildTime`
