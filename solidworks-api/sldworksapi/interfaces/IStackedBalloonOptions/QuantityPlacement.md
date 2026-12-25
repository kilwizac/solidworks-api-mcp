---
type: property
interface: IStackedBalloonOptions
member: QuantityPlacement
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [dimensions]
readonly: false
---

# IStackedBalloonOptions.QuantityPlacement

Gets and sets the placement of a BOM item quantity with respect to its balloon.

## Signature

```csharp
System.Int32 QuantityPlacement {get; set;}
```

## Return Value

Placement of BOM item quantity value as defined in swBalloonQuantityPlacement_e; only swBalloonQuantityPlacement_e.swBalloonQuantityPlacement_Top and swBalloonQuantityPlacement_e.swBalloonQuantityPlacement_Bottom are valid options for stacked balloons

## Remarks

See the SOLIDWORKS Help for additional details about stacked balloons.

## Availability

SOLIDWORKS 2012 SP0 and later

## Examples

- [IStackedBalloonOptions](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IStackedBalloonOptions.html)
