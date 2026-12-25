---
type: property
interface: IThreadFeatureData
member: Pitch
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: false
---

# IThreadFeatureData.Pitch

Gets or sets the pitch of the thread helix of this thread feature.

## Signature

```csharp
System.Double Pitch {get; set;}
```

## Return Value

0.0 < Pitch of the helix; default is determined by interrogating the selected configuration's profile sketch

## Remarks

Specify either a value or an equation that starts with an equal sign (=).

This property is valid only if IThreadFeatureData::PitchOverride is set to true.

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IThreadFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IThreadFeatureData.html)

## See Also

- `IThreadFeatureData.MultipleStart`
