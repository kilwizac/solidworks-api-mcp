---
type: property
interface: IStackedBalloonOptions
member: LowerText
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [dimensions]
readonly: false
---

# IStackedBalloonOptions.LowerText

Gets and sets the lower text of the balloons.

## Signature

```csharp
System.String LowerText {get; set;}
```

## Return Value

Lower text of the balloons (see Remarks)

## Remarks

This property is valid only when IStackedBalloonOptions::Style is set to swBalloonStyle_e.swBS_SplitCirc. See the SOLIDWORKS Help for additional details about stacked balloons.

## Availability

SOLIDWORKS 2012 SP0 and later

## Examples

- [IStackedBalloonOptions](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IStackedBalloonOptions.html)
