---
type: property
interface: IThreadFeatureData
member: PitchOverride
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: false
---

# IThreadFeatureData.PitchOverride

Gets or sets whether to override the pitch of the thread helix of this thread feature.

## Signature

```csharp
System.Boolean PitchOverride {get; set;}
```

## Return Value

True to override the pitch, false to not (default)

## Remarks

If this property is set to true, use IThreadFeatureData::Pitch to set the pitch of the thread helix.

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IThreadFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IThreadFeatureData.html)
