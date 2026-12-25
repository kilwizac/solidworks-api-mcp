---
type: property
interface: IBalloonOptions
member: UpperText
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [dimensions]
readonly: false
---

# IBalloonOptions.UpperText

Gets and sets the upper text of the balloon.

## Signature

```csharp
System.String UpperText {get; set;}
```

## Return Value

Upper text of the balloon (see Remarks)

## Remarks

You can only get or set the upper text in a BOM balloon using INote::GetBomBalloonText or INote::SetBomBalloonText after inserting a BOM balloon.

See the SOLIDWORKS Help for additional details about balloons.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0
