---
type: property
interface: IStackedBalloonOptions
member: LowerTextContent
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [dimensions]
readonly: false
---

# IStackedBalloonOptions.LowerTextContent

Gets and sets the style of the lower text of the balloons.

## Signature

```csharp
System.Int32 LowerTextContent {get; set;}
```

## Return Value

Style of the lower text of the balloons as defined in swBalloonTextContent_e; specify -1 to use the document default lower text style (see Remarks)

## Remarks

This property is valid only when IStackedBalloonOptions::Style is set to swBalloonStyle_e.swBS_SplitCirc.

| To get or set document default values for LowerTextContent... | Use... |
|---|---|
| Get | IModelDocExtension::GetUserPreferenceInteger(swUserPreferenceIntegerValue_e.swDetailingBOMLowerText, swUserPreferenceOption_e.swDetailingNoOptionSpecified) |
| Set | IModelDocExtension::SetUserPreferenceInteger(swUserPreferenceIntegerValue_e.swDetailingBOMLowerText, swUserPreferenceOption_e.swDetailingNoOptionSpecified, swBalloonTextContent_e.<Value>) |

See the SOLIDWORKS Help for additional details about stacked balloons.

## Availability

SOLIDWORKS 2012 SP0 and later

## Examples

- [IStackedBalloonOptions](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IStackedBalloonOptions.html)
