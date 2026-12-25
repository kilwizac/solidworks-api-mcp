---
type: method
interface: IModeler
member: ThickenSheet
returns: Body2
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [documents]
---

# IModeler.ThickenSheet

Thickens a sheet body.

## Signature

```csharp
Body2 ThickenSheet(Body2 Sheet, System.Double Thickness, System.Int32 Direction)
```

## Parameters

- `Sheet` (Body2): Sheet body that defines the profile for the temporary thickened body
- `Thickness` (System.Double): Thickness of the temporary thickened body
- `Direction` (System.Int32): Direction in which to thicken the sheet body as defined in swThickenDirection_e

## Return Value

Temporary thickened body

## Remarks

If you set Direction to swThickenDirection_Both, then the value set for Thickness is used in both directions.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Thicken Sheet Body (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Thicken_Sheet_Body_Example_VB.htm)
