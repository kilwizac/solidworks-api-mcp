---
type: method
interface: IBaseFlangeFeatureData
member: GetTableRadii
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [features]
---

# IBaseFlangeFeatureData.GetTableRadii

Gets the bend radii from the gauge table for this base flange feature.

## Signature

```csharp
System.Object GetTableRadii(System.String ThicknessTableName)
```

## Parameters

- `ThicknessTableName` (System.String): Gauge table thickness names (see Remarks)

## Return Value

Array of bend radii

## Remarks

Before calling this method call, IBaseFlangeFeatureData::GetTableThicknesses to get the names of the thicknesses in the gauge table.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Create Base-Flange Feature Using Gauge Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Base-Flange_Feature_Using_Gauge_Table_Example_VB.htm)

## See Also

- `IBaseFlangeFeatureData.IGetTableRadii`
- `IBaseFlangeFeatureData.GaugeTablePath`
- `IBaseFlangeFeatureData.GetTableRadiiCount`
- `IBaseFlangeFeatureData.OverrideRadius`
- `IBaseFlangeFeatureData.TableRadius`
- `IBaseFlangeFeatureData.UseGaugeTable`
