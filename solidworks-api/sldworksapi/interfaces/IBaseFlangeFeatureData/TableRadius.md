---
type: property
interface: IBaseFlangeFeatureData
member: TableRadius
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [features]
readonly: false
---

# IBaseFlangeFeatureData.TableRadius

Gets or sets the bend radius, if is not overridden, in the gauge table for this base flange feature.

## Signature

```csharp
System.Double TableRadius {get; set;}
```

## Return Value

Bend radius

## Remarks

If the bend radius is not overridden, then the value for the bend radius is the value returned or set by IBaseFlangeFeatureData::BendRadius.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Create Base-Flange Feature Using Gauge Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Base-Flange_Feature_Using_Gauge_Table_Example_VB.htm)

## See Also

- `IBaseFlangeFeatureData.GetTableRadii`
- `IBaseFlangeFeatureData.IGetTableRadii`
- `IBaseFlangeFeatureData.GetTableRadiiCount`
- `IBaseFlangeFeatureData.GaugeTablePath`
- `IBaseFlangeFeatureData.OverrideRadius`
- `IBaseFlangeFeatureData.UseGaugeTable`
