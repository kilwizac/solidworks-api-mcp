---
type: property
interface: IAutoBalloonOptions
member: Layout
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [dimensions]
readonly: false
---

# IAutoBalloonOptions.Layout

Gets and sets the style of the layout of balloons.

## Signature

```csharp
System.Int32 Layout {get; set;}
```

## Return Value

Style of the balloon layout as defined in swBalloonLayoutType_e; specify -1 to use the document default layout style (see Remarks)

## Remarks

| To get or set the document default values for Layout... | Use... |
|---|---|
| Get | IModelDocExtension::GetUserPreferenceInteger(swUserPreferenceIntegerValue_e.swDetailingAutoBalloonLayout, swUserPreferenceOption_e.swDetailingNoOptionSpecified) |
| Set | IModelDocExtension::SetUserPreferenceInteger(swUserPreferenceIntegerValue_e.swDetailingAutoBalloonLayout, swUserPreferenceOption_e.swDetailingNoOptionSpecified, swBalloonLayoutType_e.<Value>) |

See the SOLIDWORKS Help for additional details about autoballoons.

## Availability

SOLIDWORKS 2012 SP0 and later

## Examples

- [IAutoBalloonOptions](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IAutoBalloonOptions.html)
