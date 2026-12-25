---
type: method
interface: ISheetMetalGaugeTableParameters
member: SetGaugeTablePath
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [features]
---

# ISheetMetalGaugeTableParameters.SetGaugeTablePath

Sets the full path name of this gauge table.

## Signature

```csharp
System.Boolean SetGaugeTablePath(System.String GaugeTablePath)
```

## Parameters

- `GaugeTablePath` (System.String): Full path name

## Return Value

True if gauge table path successfully set, false if not

## Remarks

Installed sheet metal gauge tables are located in install_dir\lang\english\Sheet Metal Gauge Tables.

## Availability

SOLIDWORKS 2021 FCS, Revision Number 29

## Examples

See the ISheetMetalGaugeTableParameters examples.

## See Also

- `ISheetMetalGaugeTableParameters.GetGaugeTablePath`
