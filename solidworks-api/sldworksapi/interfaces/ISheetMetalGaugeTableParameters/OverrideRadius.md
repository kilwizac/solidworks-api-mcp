---
type: property
interface: ISheetMetalGaugeTableParameters
member: OverrideRadius
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [features]
readonly: true
---

# ISheetMetalGaugeTableParameters.OverrideRadius

Gets whether the bend radius of this gauge table is overridden.

## Signature

```csharp
System.Boolean OverrideRadius {get;}
```

## Return Value

True if gauge table bend radius is overridden, false if not

## Availability

SOLIDWORKS 2021 FCS, Revision Number 29

## Examples

See the ISheetMetalGaugeTableParameters examples.

## See Also

- `ISheetMetalGaugeTableParameters.SetRadius`
- `ISheetMetalGaugeTableParameters.GetAvailableRadii`
- `ISheetMetalGaugeTableParameters.GetCurrentRadius`
- `ISheetMetalGaugeTableParameters.GetRadiiCount`
