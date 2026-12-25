---
type: property
interface: IStackedBalloonOptions
member: UpperTextContent
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [dimensions]
readonly: false
---

# IStackedBalloonOptions.UpperTextContent

Gets and sets the style of the upper text of the balloons.

## Signature

```csharp
System.Int32 UpperTextContent {get; set;}
```

## Return Value

Style of the upper text as defined in swBalloonTextContent_e; specify -1 to use the document default upper text style (see Remarks)

## Remarks

| To get or set document default values for UpperTextContent... | Use... |
|---|---|
| Get | IModelDocExtension::GetUserPreferenceInteger(swUserPreferenceIntegerValue_e.swDetailingBOMUpperText, swUserPreferenceOption_e.swDetailingNoOptionSpecified) |
| Set | IModelDocExtension::SetUserPreferenceInteger(swUserPreferenceIntegerValue_e.swDetailingBOMUpperText, swUserPreferenceOption_e.swDetailingNoOptionSpecified, swBalloonTextContent_e.<Value>) |

See the SOLIDWORKS Help for additional details about stacked balloons.

## Availability

SOLIDWORKS 2012 SP0 and later

## Examples

- [IStackedBalloonOptions](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IStackedBalloonOptions.html)
