---
type: method
interface: IBaseFlangeFeatureData
member: IGetTableThicknesses
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [features]
---

# IBaseFlangeFeatureData.IGetTableThicknesses

Gets the names of the thicknesses from the gauge table for this base flange feature.

## Signature

```csharp
System.String IGetTableThicknesses(System.Int32 NCount)
```

## Parameters

- `NCount` (System.Int32): Number of thickness names

## Return Value

- in-process, unmanaged C++: Pointer to an array of names of the thicknesses

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IBaseFlangeFeatureData::GetTableThicknessesCount to get the value for NCount.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IBaseFlangeFeatureData.GetTableThicknesses`
- `IBaseFlangeFeatureData.GaugeTablePath`
- `IBaseFlangeFeatureData.TableThickness`
- `IBaseFlangeFeatureData.ThicknessTableName`
- `IBaseFlangeFeatureData.UseGaugeTable`
