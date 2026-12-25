---
type: property
interface: IAutoBalloonOptions
member: LowerText
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [dimensions]
readonly: false
---

# IAutoBalloonOptions.LowerText

Gets and sets the lower text of the balloons.

## Signature

```csharp
System.String LowerText {get; set;}
```

## Return Value

Lower text of the balloons (see Remarks)

## Remarks

This property is valid only when IAutoBalloonOptions::Style is set to swBalloonStyle_e.swBS_SplitCirc.

You can only get or set the lower text in a BOM balloon using INote::GetBomBalloonText or INote::SetBomBalloonText after inserting a BOM balloon.

See the SOLIDWORKS Help for additional details about autoballoons.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0
