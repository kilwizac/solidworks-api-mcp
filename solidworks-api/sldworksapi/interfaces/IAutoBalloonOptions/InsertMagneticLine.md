---
type: property
interface: IAutoBalloonOptions
member: InsertMagneticLine
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [dimensions]
readonly: false
---

# IAutoBalloonOptions.InsertMagneticLine

Gets and sets whether to insert magnetic lines with balloons.

## Signature

```csharp
System.Boolean InsertMagneticLine {get; set;}
```

## Return Value

True to insert magnetic lines, false to not; only valid when IAutoBalloonOptons::Layout is not set to swBalloonLayoutType_e.swDetailingBalloonLayout_Circle

## Remarks

See the SOLIDWORKS Help for additional details about autoballoons.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

See IAutoBalloonOptions examples.
