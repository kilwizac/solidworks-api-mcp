---
type: property
interface: IBalloonOptions
member: Style
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [dimensions]
readonly: false
---

# IBalloonOptions.Style

Gets and sets the style of the balloon.

## Signature

```csharp
System.Int32 Style {get; set;}
```

## Return Value

Balloon style as defined in swBalloonStyle_e; specify -1 to use the document default balloon style (see Remarks)

## Remarks

| To get or set document default values for Style... | Use... |
|---|---|
| Get | IModelDocExtension::GetUserPreferenceInteger((swUserPreferenceIntegerValue_e.swDetailingBOMBalloonStyle, swUserPreferenceOption_e.swDetailingNoOptionSpecified) |
| Set | IModelDocExtension::SetUserPreferenceInteger(swUserPreferenceIntegerValue_e.swDetailingBOMBalloonStyle, swUserPreferenceOption_e.swDetailingNoOptionSpecified, swBalloonStyle_e.<Value>) |

See the SOLIDWORKS Help for additional details about balloons.

## Availability

SOLIDWORKS 2012 SP0 and later

## Examples

- [IBalloonOptions](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IBalloonOptions.html)
