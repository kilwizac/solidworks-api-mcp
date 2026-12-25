---
type: property
interface: IThreadFeatureData
member: NumberOfStarts
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: false
---

# IThreadFeatureData.NumberOfStarts

Gets or sets the number of times the thread is created in an evenly-spaced pattern around the hole or shaft of this thread feature.

## Signature

```csharp
System.Int32 NumberOfStarts {get; set;}
```

## Return Value

2 (default) <= Number of times the thread is started <= 1000

## Remarks

This property is valid only if IThreadFeatureData::MultipleStart is set to true.

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IThreadFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IThreadFeatureData.html)
