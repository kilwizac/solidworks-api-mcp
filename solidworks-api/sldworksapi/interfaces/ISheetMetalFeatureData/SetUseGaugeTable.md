---
type: method
interface: ISheetMetalFeatureData
member: SetUseGaugeTable
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
---

# ISheetMetalFeatureData.SetUseGaugeTable

Sets whether to use a sheet metal feature gauge table.

## Signature

```csharp
System.Int32 SetUseGaugeTable(System.Boolean UseGaugeTable, System.String GaugeTableFile)
```

## Parameters

- `UseGaugeTable` (System.Boolean): True to use a gauge table, false to not
- `GaugeTableFile` (System.String): Gauge table file name; valid only if UseGaugeTable is true

## Return Value

Result code as defined in swSheetMetalModifierError_e

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## See Also

- `ISheetMetalFeatureData.GetUseGaugeTable`
