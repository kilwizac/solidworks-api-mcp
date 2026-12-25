---
type: property
interface: IThreadFeatureData
member: MaintainThreadLength
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: false
---

# IThreadFeatureData.MaintainThreadLength

Gets or sets whether to keep the thread a constant length from the starting surface in this thread feature.

## Signature

```csharp
System.Boolean MaintainThreadLength {get; set;}
```

## Return Value

True to maintain a constant thread length, false to not (default)

## Remarks

This property is valid only if:
- IThreadFeatureData::Offset is set to true.
- IThreadFeatureData::EndCondition is set to swThreadEndCondition_e:
- swThreadEndCondition_Blind

- or -

- swThreadEndCondition_Revolutions

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IThreadFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IThreadFeatureData.html)
