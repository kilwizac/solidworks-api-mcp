---
type: method
interface: ISheetMetalGaugeTableParameters
member: GetGaugeTablePath
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [features]
---

# ISheetMetalGaugeTableParameters.GetGaugeTablePath

Gets the full path name of this gauge table.

## Signature

```csharp
System.Boolean GetGaugeTablePath(ref System.String GaugeTablePath)
```

The help page gives `GaugeTablePath` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `GaugeTablePath` (System.String): Full path name of the gauge table

## Return Value

True if gauge table path successfully retrieved, false if not

## Availability

SOLIDWORKS 2021 FCS, Revision Number 29

## Examples

See the ISheetMetalGaugeTableParameters examples.

## See Also

- `ISheetMetalGaugeTableParameters.SetGaugeTablePath`
