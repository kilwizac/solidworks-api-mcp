---
type: property
interface: IThreadFeatureData
member: EndCondition
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: false
---

# IThreadFeatureData.EndCondition

Gets or sets the end condition for this thread feature.

## Signature

```csharp
System.Int32 EndCondition {get; set;}
```

## Return Value

Thread end condition as defined in swThreadEndCondition_e; default is swThreadEndCondition_e.swThreadEndCondition_Blind

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IThreadFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IThreadFeatureData.html)

## See Also

- `IThreadFeatureData.GetEndConditionReference`
- `IThreadFeatureData.SetEndConditionReference`
- `IThreadFeatureData.BlindDepth`
- `IThreadFeatureData.EndConditionOffset`
- `IThreadFeatureData.EndConditionOffsetDistance`
- `IThreadFeatureData.EndConditionOffsetReverse`
- `IThreadFeatureData.MaintainThreadLength`
- `IThreadFeatureData.ReverseDirection`
- `IThreadFeatureData.Revolutions`
