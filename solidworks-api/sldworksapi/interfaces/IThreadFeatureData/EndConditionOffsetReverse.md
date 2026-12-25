---
type: property
interface: IThreadFeatureData
member: EndConditionOffsetReverse
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: false
---

# IThreadFeatureData.EndConditionOffsetReverse

Gets or sets whether to flip the offset of the end condition to the opposite side of the end condition reference in this thread feature.

## Signature

```csharp
System.Boolean EndConditionOffsetReverse {get; set;}
```

## Return Value

True to flip the offset, false to not (default)

## Remarks

This property is valid only if:
- IThreadFeatureData::EndCondition is set to swThreadEndCondition_e.swThreadEndCondition_UpToSelection.

- and -

- IThreadFeatureData::EndConditionOffset is set to true.

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IThreadFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IThreadFeatureData.html)
