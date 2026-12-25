---
type: property
interface: ISMCornerReliefData
member: SlotWidth
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
readonly: false
---

# ISMCornerReliefData.SlotWidth

Gets and sets the width of this corner relief slot.

## Signature

```csharp
System.Double SlotWidth {get; set;}
```

## Return Value

Corner relief slot width (see Remarks)

## Remarks

This property is valid only if ISMCornerReliefData::ReliefType is set to one of the following swCornerReliefType_e members. If...:
- swCornerCircularRelief, then this property returns a radial slot width value.
- swCornerObroundRelief, then this property returns a linear slot width value.

## Availability

SOLIDWORKS 2022 SP0 and later

## Examples

- [ICornerReliefFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ICornerReliefFeatureData.html)
