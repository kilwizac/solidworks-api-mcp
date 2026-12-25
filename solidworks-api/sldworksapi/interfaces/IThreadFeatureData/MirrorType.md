---
type: property
interface: IThreadFeatureData
member: MirrorType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: false
---

# IThreadFeatureData.MirrorType

Gets or sets how to flip the profile of the thread helix of this thread feature.

## Signature

```csharp
System.Int32 MirrorType {get; set;}
```

## Return Value

Mirror profile type as defined in swThreadMirrorType_e; default is swThreadMirrorType_e.swThreadMirrorType_Horizontally

## Remarks

This property is valid only if IThreadFeatureData::MirrorProfile is set to true.

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IThreadFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IThreadFeatureData.html)
