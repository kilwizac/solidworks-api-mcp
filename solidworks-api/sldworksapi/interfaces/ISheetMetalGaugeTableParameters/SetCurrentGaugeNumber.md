---
type: method
interface: ISheetMetalGaugeTableParameters
member: SetCurrentGaugeNumber
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [features]
---

# ISheetMetalGaugeTableParameters.SetCurrentGaugeNumber

Sets the current gauge number in this gauge table.

## Signature

```csharp
System.Boolean SetCurrentGaugeNumber(System.String GaugeNumber)
```

## Parameters

- `GaugeNumber` (System.String): Gauge number string (see Remarks)

## Return Value

True if current gauge number successfully set, false if not

## Remarks

Use ISheetMetalGaugeTableParameters::GetAvailableGaugeNumbers to determine GaugeNumber.

## Availability

SOLIDWORKS 2021 SP0 and later

## Examples

- [ISheetMetalGaugeTableParameters](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISheetMetalGaugeTableParameters.html)

## See Also

- `ISheetMetalGaugeTableParameters.GetCurrentGaugeNumber`
- `ISheetMetalGaugeTableParameters.GetGaugeNumberCount`
- `ISheetMetalGaugeTableParameters.SetThickness`
