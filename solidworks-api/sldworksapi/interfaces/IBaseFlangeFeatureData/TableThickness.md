---
type: property
interface: IBaseFlangeFeatureData
member: TableThickness
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [features]
readonly: false
---

# IBaseFlangeFeatureData.TableThickness

Gets or sets the thickness, if it is not overridden, in the gauge table for this base flange feature.

## Signature

```csharp
System.Double TableThickness {get; set;}
```

## Return Value

Thickness

## Remarks

If the thickness is not overridden, then the value for thickness is the value returned or set by IBaseFlangeFeatureData::Thickness.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Create Base-Flange Feature Using Gauge Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Base-Flange_Feature_Using_Gauge_Table_Example_VB.htm)

## See Also

- `IBaseFlangeFeatureData.GetTableThicknesses`
- `IBaseFlangeFeatureData.IGetTableThicknesses`
- `IBaseFlangeFeatureData.GetTableThicknessesCount`
- `IBaseFlangeFeatureData.GaugeTablePath`
- `IBaseFlangeFeatureData.ThicknessTableName`
- `IBaseFlangeFeatureData.UseGaugeTable`
