---
type: method
interface: IBaseFlangeFeatureData
member: GetTableRadiiCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [features]
---

# IBaseFlangeFeatureData.GetTableRadiiCount

Gets the number of bend radii for the thickness names from the gauge table for this base flange feature.

## Signature

```csharp
System.Int32 GetTableRadiiCount(System.String ThicknessTableName)
```

## Parameters

- `ThicknessTableName` (System.String): Thickness names

## Return Value

Number of bend radii

## Remarks

Call this method before calling IBaseFlangeFeatureData::IGetTableRadii.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IBaseFlangeFeatureData.GetTableRadii`
- `IBaseFlangeFeatureData.GaugeTablePath`
- `IBaseFlangeFeatureData.OverrideRadius`
- `IBaseFlangeFeatureData.TableRadius`
- `IBaseFlangeFeatureData.UseGaugeTable`
