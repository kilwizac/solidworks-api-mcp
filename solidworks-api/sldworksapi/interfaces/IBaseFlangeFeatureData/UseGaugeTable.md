---
type: property
interface: IBaseFlangeFeatureData
member: UseGaugeTable
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [features]
readonly: false
---

# IBaseFlangeFeatureData.UseGaugeTable

Gets or sets whether to use a gauge table for this base flange feature.

## Signature

```csharp
System.Boolean UseGaugeTable {get; set;}
```

## Return Value

True to use a gauge table, false to not

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Create Base-Flange Feature Using Gauge Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Base-Flange_Feature_Using_Gauge_Table_Example_VB.htm)

## See Also

- `IBaseFlangeFeatureData.GetTableRadii`
- `IBaseFlangeFeatureData.IGetTableRadii`
- `IBaseFlangeFeatureData.GetTableRadiiCount`
- `IBaseFlangeFeatureData.GetTableThicknesses`
- `IBaseFlangeFeatureData.IGetTableThicknesses`
- `IBaseFlangeFeatureData.GetTableThicknessesCount`
- `IBaseFlangeFeatureData.GaugeTablePath`
- `IBaseFlangeFeatureData.KFactor`
- `IBaseFlangeFeatureData.OverrideKFactor`
- `IBaseFlangeFeatureData.OverrideRadius`
- `IBaseFlangeFeatureData.OverrideThickness`
- `IBaseFlangeFeatureData.TableKFactor`
- `IBaseFlangeFeatureData.TableThickness`
- `IBaseFlangeFeatureData.ThicknessTableName`
- `IBaseFlangeFeatureData.TableRadius`
