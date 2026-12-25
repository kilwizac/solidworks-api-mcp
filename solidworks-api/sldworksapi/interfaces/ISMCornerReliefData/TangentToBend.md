---
type: property
interface: ISMCornerReliefData
member: TangentToBend
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
readonly: false
---

# ISMCornerReliefData.TangentToBend

Gets and sets whether to make the corner relief tangent to the inside bend edges.

## Signature

```csharp
System.Boolean TangentToBend {get; set;}
```

## Return Value

True to make the corner relief tangent to the inside bend edges, false to not

## Remarks

This property is valid only if:
- ICornerReliefFeatureData::CornerType is set to swCornerReliefBendType_e.swCornerReliefBendType_TwoBend

- And -

- ISMCornerReliefData::ReliefType is set to swCornerReliefType_e.:
  - swCornerCircularRelief
  - swCornerRectangularRelief

## Availability

SOLIDWORKS 2022 SP0 and later

## Examples

- [ICornerReliefFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ICornerReliefFeatureData.html)
