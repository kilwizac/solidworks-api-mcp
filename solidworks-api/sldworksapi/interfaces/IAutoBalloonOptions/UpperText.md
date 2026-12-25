---
type: property
interface: IAutoBalloonOptions
member: UpperText
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [dimensions]
readonly: false
---

# IAutoBalloonOptions.UpperText

Gets and sets the upper text of the balloons.

## Signature

```csharp
System.String UpperText {get; set;}
```

## Return Value

Upper text of the balloons

## Remarks

You can only get or set the upper text in a BOM autoballoon using INote::GetBomBalloonText or INote::SetBomBalloonText after inserting a BOM balloon.

See the SOLIDWORKS Help for additional details about autoballoons.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0
