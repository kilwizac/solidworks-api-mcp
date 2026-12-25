---
type: property
interface: IStackedBalloonOptions
member: Size
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [dimensions]
readonly: false
---

# IStackedBalloonOptions.Size

Gets and sets the size of the balloons.

## Signature

```csharp
System.Int32 Size {get; set;}
```

## Return Value

Balloon size as defined in swBalloonFit_e; specify -1 to use the document default balloon size (see Remarks)

## Remarks

| To get or set document default values for Size... | Use... |
|---|---|
| Get | IModelDocExtension::GetUserPreferenceInteger((swUserPreferenceIntegerValue_e.swDetailingBOMBalloonFit, swUserPreferenceOption_e.swDetailingNoOptionSpecified) |
| Set | IModelDocExtension::SetUserPreferenceInteger; (swUserPreferenceIntegerValue_e.swDetailingBOMBalloonFit, swUserPreferenceOption_e.swDetailingNoOptionSpecified, swBalloonFit_e.<Value>) |

See the SOLIDWORKS Help for additional details about stacked balloons.

## Availability

SOLIDWORKS 2012 SP0 and later

## Examples

- [IStackedBalloonOptions](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IStackedBalloonOptions.html)
