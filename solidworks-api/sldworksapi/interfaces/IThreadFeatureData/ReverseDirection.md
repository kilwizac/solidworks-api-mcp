---
type: property
interface: IThreadFeatureData
member: ReverseDirection
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: false
---

# IThreadFeatureData.ReverseDirection

Gets or sets whether to reverse the direction of the Blind or Revolutions end condition of this thread feature.

## Signature

```csharp
System.Boolean ReverseDirection {get; set;}
```

## Return Value

True to reverse the direction of the Blind or Revolutions end condition, false to not (default)

## Remarks

This property is valid only if IThreadFeatureData::EndCondition is set to swThreadEndCondition_e:
- swThreadEndCondition_Blind

- or -

- swThreadEndCondition_Revolutions.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0
