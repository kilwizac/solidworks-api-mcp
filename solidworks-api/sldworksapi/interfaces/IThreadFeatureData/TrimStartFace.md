---
type: property
interface: IThreadFeatureData
member: TrimStartFace
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features, geometry]
readonly: false
---

# IThreadFeatureData.TrimStartFace

Gets or sets whether to align the thread to the start face of this thread feaure.

## Signature

```csharp
System.Boolean TrimStartFace {get; set;}
```

## Return Value

True to align the thread to the start face, false to not (default)

## Remarks

This property is valid only if the thread profile extends beyond the trimming face.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

See the IThreadFeatureData examples.

## See Also

- `IThreadFeatureData.TrimEndFace`
- `IThreadFeatureData.MultipleStart`
- `IThreadFeatureData.RightHanded`
