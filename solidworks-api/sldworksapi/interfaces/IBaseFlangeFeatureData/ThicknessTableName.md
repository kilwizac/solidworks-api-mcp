---
type: property
interface: IBaseFlangeFeatureData
member: ThicknessTableName
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [features]
readonly: false
---

# IBaseFlangeFeatureData.ThicknessTableName

Gets or sets the name of the thickness from the gauge table, if thickness not overridden, for this base flange feature.

## Signature

```csharp
System.String ThicknessTableName {get; set;}
```

## Return Value

Name of thickness

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Create Base-Flange Feature Using Gauge Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Base-Flange_Feature_Using_Gauge_Table_Example_VB.htm)

## See Also

- `IBaseFlangeFeatureData.GetTableThicknesses`
- `IBaseFlangeFeatureData.IGetTableThicknesses`
- `IBaseFlangeFeatureData.GetTableThicknessesCount`
- `IBaseFlangeFeatureData.GaugeTablePath`
- `IBaseFlangeFeatureData.TableThickness`
- `IBaseFlangeFeatureData.UseGaugeTable`
