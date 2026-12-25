---
type: property
interface: IThreadFeatureData
member: MultipleStart
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: false
---

# IThreadFeatureData.MultipleStart

Gets or sets whether the thread has multiple starts in this thread feature.

## Signature

```csharp
System.Boolean MultipleStart {get; set;}
```

## Return Value

True if the thread has multiple starts, false if not (default)

## Remarks

If this property is set to true, use IThreadFeatureData::NumberOfStarts to set the number of times the thread is created in an evenly-spaced circular pattern around the hole or shaft.

IThreadFeatureData::Pitch must permit multiple starts without causing crossing or self-intersecting threads. For example, the pitch of one thread must be wide enough to allow the nesting of other threads of different pitch.

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IThreadFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IThreadFeatureData.html)

## See Also

- `IThreadFeatureData.TrimEndFace`
- `IThreadFeatureData.TrimStartFace`
- `IThreadFeatureData.RightHanded`
