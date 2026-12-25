---
type: property
interface: IFeatureStatistics
member: TotalRebuildTime
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [features]
readonly: true
---

# IFeatureStatistics.TotalRebuildTime

Gets the time, in seconds, it takes to rebuild (update) all features in a part document.

## Signature

```csharp
System.Double TotalRebuildTime {get;}
```

## Return Value

Time, in seconds, it takes to rebuild (update) all features

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get Part's Feature Statistics (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Part's_Feature_Statistics_Example_VBNET.htm)
- [Get Part's Feature Statistics (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Part's_Feature_Statistics_Example_VB.htm)
- [Get Part's Feature Statistics (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Part's_Feature_Statistics_Example_CSharp.htm)

## See Also

- `IFeatureStatistics.FeatureUpdatePercentageTimes`
- `IFeatureStatistics.FeatureUpdateTimes`
