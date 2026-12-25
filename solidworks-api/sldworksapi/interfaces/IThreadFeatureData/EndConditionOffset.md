---
type: property
interface: IThreadFeatureData
member: EndConditionOffset
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: false
---

# IThreadFeatureData.EndConditionOffset

Gets or sets whether to offset the end condition of this thread feature.

## Signature

```csharp
System.Boolean EndConditionOffset {get; set;}
```

## Return Value

True to offset the end condition, false to not (default)

## Remarks

This property is valid only if IThreadFeatureData::EndCondition is set to swThreadEndCondition_e.swThreadEndCondition_UpToSelection.

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IThreadFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IThreadFeatureData.html)

## See Also

- `IThreadFeatureData.EndConditionOffsetDistance`
- `IThreadFeatureData.EndConditionOffsetReverse`
