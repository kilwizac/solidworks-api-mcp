---
type: property
interface: IAutoBalloonOptions
member: CustomSize
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [dimensions]
readonly: false
---

# IAutoBalloonOptions.CustomSize

Gets and sets the user-defined size of the balloons.

## Signature

```csharp
System.Double CustomSize {get; set;}
```

## Return Value

User-defined size of the balloons; valid only when IAutoBalloonOptions::Size is set to swBalloonFit_e.swBF_UserDef

## Remarks

See the SOLIDWORKS Help for additional details about autoballoons.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0
