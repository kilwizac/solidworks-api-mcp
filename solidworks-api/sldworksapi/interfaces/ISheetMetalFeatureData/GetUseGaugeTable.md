---
type: method
interface: ISheetMetalFeatureData
member: GetUseGaugeTable
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
---

# ISheetMetalFeatureData.GetUseGaugeTable

Gets whether to use a sheet metal feature gauge table.

## Signature

```csharp
System.Int32 GetUseGaugeTable(out System.Boolean UseGaugeTable, out System.String GaugeTableFile)
```

## Parameters

- `UseGaugeTable` (System.Boolean): True to use a gauge table, false to not
- `GaugeTableFile` (System.String): Gauge table file name; valid only if UseGaugeTable is true

## Return Value

Result code as defined in swSheetMetalModifierError_e

## Availability

SOLIDWORKS 2014 SP0 and later

## Examples

- [ISheetMetalFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.ISheetMetalFeatureData.html)

## See Also

- `ISheetMetalFeatureData.SetUseGaugeTable`
