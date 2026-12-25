---
type: method
interface: IBaseFlangeFeatureData
member: GetTableThicknessesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [features]
---

# IBaseFlangeFeatureData.GetTableThicknessesCount

Gets the number of names of the thicknesses in the gauge table for this base flange feature.

## Signature

```csharp
System.Int32 GetTableThicknessesCount()
```

## Return Value

Number of names of the thicknesses

## Remarks

Call this method before calling IBaseFlangeFeatureData::IGetTableThicknesses to get the size of the array for that method.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IBaseFlangeFeatureData.GetTableThicknesses`
- `IBaseFlangeFeatureData.GaugeTablePath`
- `IBaseFlangeFeatureData.OverrideThickness`
- `IBaseFlangeFeatureData.TableThickness`
- `IBaseFlangeFeatureData.ThicknessTableName`
- `IBaseFlangeFeatureData.UseGaugeTable`
