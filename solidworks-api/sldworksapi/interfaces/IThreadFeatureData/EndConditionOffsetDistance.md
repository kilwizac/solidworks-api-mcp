---
type: property
interface: IThreadFeatureData
member: EndConditionOffsetDistance
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: false
---

# IThreadFeatureData.EndConditionOffsetDistance

Gets or sets the end condition offset distance of this thread feature.

## Signature

```csharp
System.Double EndConditionOffsetDistance {get; set;}
```

## Return Value

0.0 (default) < End condition offset distance

## Remarks

This property is valid only if:
- IThreadFeatureData::EndCondition is set to swThreadEndCondition_e.swThreadEndCondition_UpToSelection.

- and -

- IThreadFeatureData::EndConditionOffset is set to true.

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IThreadFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IThreadFeatureData.html)
