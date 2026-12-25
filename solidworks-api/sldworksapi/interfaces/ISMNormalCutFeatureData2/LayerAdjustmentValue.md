---
type: property
interface: ISMNormalCutFeatureData2
member: LayerAdjustmentValue
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [features]
readonly: false
---

# ISMNormalCutFeatureData2.LayerAdjustmentValue

Gets or sets the offset plane adjustment value.

## Signature

```csharp
System.Double LayerAdjustmentValue {get; set;}
```

## Return Value

0.0 <= offset <= 1.0

## Remarks

This property is valid only if ISMNormalCutFeatureData2::NormalCutParameters is set to swNormalCutParameters_e.swNormalCutOffsetPlane.

If ISMNormalCutFeatureData2::LinkToKFactor is set to true, this property is automatically set to 0.5.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0
