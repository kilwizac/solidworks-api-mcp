---
type: method
interface: ISheetMetalGaugeTableParameters
member: SetRadius
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [features]
---

# ISheetMetalGaugeTableParameters.SetRadius

Sets the bend radius in this gauge table.

## Signature

```csharp
System.Boolean SetRadius(System.Double Radius, System.Boolean Override)
```

## Parameters

- `Radius` (System.Double): Bend radius
- `Override` (System.Boolean): True to override an existing value, false to not (see Remarks)

## Return Value

True if bend radius successfully set, false if not

## Remarks

If Override is:
- true, then specify an override bend radius in Radius.
- false, then specify Radius using one of the default bend radii for the current gauge number from the gauge table. Use ISheetMetalGaugeTableParameters::GetAvailableRadii to choose a value for Radius.

## Availability

SOLIDWORKS 2021 SP0 and later

## Examples

- [ISheetMetalGaugeTableParameters](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISheetMetalGaugeTableParameters.html)

## See Also

- `ISheetMetalGaugeTableParameters.OverrideRadius`
- `ISheetMetalGaugeTableParameters.GetCurrentRadius`
- `ISheetMetalGaugeTableParameters.GetRadiiCount`
- `ISheetMetalGaugeTableParameters.SetThickness`
