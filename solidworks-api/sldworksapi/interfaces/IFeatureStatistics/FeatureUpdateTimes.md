---
type: property
interface: IFeatureStatistics
member: FeatureUpdateTimes
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [features]
readonly: true
---

# IFeatureStatistics.FeatureUpdateTimes

Gets the times, in seconds, it takes to update (rebuild) each feature in a part document.

## Signature

```csharp
System.Object FeatureUpdateTimes {get;}
```

## Return Value

Array of times, in seconds, it takes to udpate (rebuild) each feature in a part document

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get Part's Feature Statistics (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Part's_Feature_Statistics_Example_VBNET.htm)
- [Get Part's Feature Statistics (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Part's_Feature_Statistics_Example_VB.htm)
- [Get Part's Feature Statistics (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Part's_Feature_Statistics_Example_CSharp.htm)

## See Also

- `IFeatureStatistics.FeatureUpdatePercentageTimes`
- `IFeatureStatistics.TotalRebuildTime`
