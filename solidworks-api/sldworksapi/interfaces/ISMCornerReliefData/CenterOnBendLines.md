---
type: property
interface: ISMCornerReliefData
member: CenterOnBendLines
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
readonly: false
---

# ISMCornerReliefData.CenterOnBendLines

Gets and sets whether to center this corner relative to the bend lines.

## Signature

```csharp
System.Boolean CenterOnBendLines {get; set;}
```

## Return Value

True to center relative to the bend lines, false to not

## Remarks

This property is valid only if:
- ICornerReliefFeatureData::CornerType is set to swCornerReliefBendType_e.swCornerReliefBendType_TwoBend

- And -

- ISMCornerReliefData::ReliefType is set to swCornerReliefType_e.:
  - swCornerCircularRelief
  - swCornerObroundRelief
  - swCornerRectangularRelief

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30

## Examples

See the ICornerReliefFeatureData examples.
