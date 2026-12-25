---
type: property
interface: IThreadFeatureData
member: MirrorProfile
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: false
---

# IThreadFeatureData.MirrorProfile

Gets or sets whether to flip the profile of the thread helix about its horizontal or vertical axis in this thread feature.

## Signature

```csharp
System.Boolean MirrorProfile {get; set;}
```

## Return Value

True to flip the profile of the thread helix about its horizontal or vertical axis, false to not (default)

## Remarks

If this property is set to true, use IThreadFeatureData::MirrorType to specify the axis about which to flip the thread helix profile.

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IThreadFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IThreadFeatureData.html)
