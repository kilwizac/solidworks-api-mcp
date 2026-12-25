---
type: property
interface: IAutoBalloonOptions
member: ReverseDirection
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [dimensions]
readonly: false
---

# IAutoBalloonOptions.ReverseDirection

Gets and sets whether to reverse the item ordering of the balloons.

## Signature

```csharp
System.Boolean ReverseDirection {get; set;}
```

## Return Value

True to reverse the item ordering, false to not; only valid when IAutoBalloonOptions::ItemOrder is set to swBalloonItemNumbersOrder_e.swBalloonItemNumbers_OrderSequentially

## Remarks

See the SOLIDWORKS Help for additional details about autoballoons.

## Availability

SOLIDWORKS 2012 SP0 and later

## Examples

- [IAutoBalloonOptions](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IAutoBalloonOptions.html)
