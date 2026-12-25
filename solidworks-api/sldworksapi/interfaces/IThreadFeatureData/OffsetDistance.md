---
type: property
interface: IThreadFeatureData
member: OffsetDistance
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: false
---

# IThreadFeatureData.OffsetDistance

Gets or sets the offset of the starting location of the helix of this thread feature.

## Signature

```csharp
System.Double OffsetDistance {get; set;}
```

## Return Value

0.0 (default) < Offset of the starting location of the thread helix

## Remarks

This property is valid only if IThreadFeatureData::Offset is set to true.

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IThreadFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IThreadFeatureData.html)
