---
type: property
interface: IThreadFeatureData
member: ReverseOffset
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: false
---

# IThreadFeatureData.ReverseOffset

Gets or sets whether to flip the offset of the helix to the opposite side of the starting entity in this thread feature.

## Signature

```csharp
System.Boolean ReverseOffset {get; set;}
```

## Return Value

True to flip the offset of the helix, false to not (default)

## Remarks

This property is valid only if IThreadFeatureData::Offset is set to true.

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IThreadFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IThreadFeatureData.html)
