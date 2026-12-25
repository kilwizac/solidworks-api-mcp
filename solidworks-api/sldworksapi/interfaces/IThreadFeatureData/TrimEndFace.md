---
type: property
interface: IThreadFeatureData
member: TrimEndFace
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features, geometry]
readonly: false
---

# IThreadFeatureData.TrimEndFace

Gets or sets whether to align the thread to the end face of this thread feaure.

## Signature

```csharp
System.Boolean TrimEndFace {get; set;}
```

## Return Value

True to align the thread to the end face, false to not (default)

## Remarks

This property is valid only if the thread profile extends beyond the trimming face.

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IThreadFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IThreadFeatureData.html)

## See Also

- `IThreadFeatureData.TrimStartFace`
- `IThreadFeatureData.MultipleStart`
- `IThreadFeatureData.RightHanded`
