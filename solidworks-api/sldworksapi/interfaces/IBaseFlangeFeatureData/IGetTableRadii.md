---
type: method
interface: IBaseFlangeFeatureData
member: IGetTableRadii
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [features]
---

# IBaseFlangeFeatureData.IGetTableRadii

Gets the bend radii from the gauge table for this base flange feature.

## Signature

```csharp
System.Double IGetTableRadii(System.String ThicknessTableName, System.Int32 NCount)
```

## Parameters

- `ThicknessTableName` (System.String): Gauge table thickness names (see Remarks)
- `NCount` (System.Int32): Number of bend radii (see Remarks)

## Return Value

- in-process, unmanaged C++: Pointer to an array of bend radii

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method call:
- IBaseFlangeFeatureData::IGetTableThicknesses to get the names of the thicknesses in the gauge table.
- IBaseFlangeFeatureData::GetTableRadiiCount to get the value for NCount.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IBaseFlangeFeatureData.GetTableRadii`
- `IBaseFlangeFeatureData.GaugeTablePath`
- `IBaseFlangeFeatureData.OverrideThickness`
- `IBaseFlangeFeatureData.ThicknessTableName`
- `IBaseFlangeFeatureData.UseGaugeTable`
