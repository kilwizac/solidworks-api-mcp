---
type: property
interface: IBaseFlangeFeatureData
member: OverrideThickness
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [features]
readonly: false
---

# IBaseFlangeFeatureData.OverrideThickness

Gets or sets whether to override the thickness value specified in the gauge table for this base flange feature.

## Signature

```csharp
System.Boolean OverrideThickness {get; set;}
```

## Return Value

True to override the thickness, false to not

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Create Base-Flange Feature Using Gauge Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Base-Flange_Feature_Using_Gauge_Table_Example_VB.htm)

## See Also

- `IBaseFlangeFeatureData.GaugeTablePath`
- `IBaseFlangeFeatureData.GetTableThicknesses`
- `IBaseFlangeFeatureData.IGetTableThicknesses`
- `IBaseFlangeFeatureData.GetTableThicknessesCount`
- `IBaseFlangeFeatureData.TableThickness`
- `IBaseFlangeFeatureData.UseGaugeTable`
