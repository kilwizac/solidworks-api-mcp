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
System.Boolean GetGaugeTablePath(out System.String GaugeTablePath)
```

## Parameters

- `GaugeTablePath` (System.String): Full path name of the gauge table

## Return Value

True if gauge table path successfully retrieved, false if not

## Availability

SOLIDWORKS 2021 SP0 and later

## Examples

- [ISheetMetalGaugeTableParameters](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISheetMetalGaugeTableParameters.html)

## See Also

- `ISheetMetalGaugeTableParameters.SetGaugeTablePath`
