---
type: property
interface: ISMCornerReliefData
member: SlotLength
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
readonly: false
---

# ISMCornerReliefData.SlotLength

Gets and sets the length of this corner relief slot.

## Signature

```csharp
System.Double SlotLength {get; set;}
```

## Return Value

Length

## Remarks

This property is valid only if ISMCornerReliefData::ReliefType is set to swCornerReliefType_e.:
- swCornerRectangularRelief
- swCornerObroundRelief

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30

## Examples

See the ICornerReliefFeatureData examples.
