---
type: method
interface: ISweepFeatureData
member: GetD2TwistAngle
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
---

# ISweepFeatureData.GetD2TwistAngle

Gets the twist angle in Direction 2 of this bidirectional sweep feature.

## Signature

```csharp
System.Double GetD2TwistAngle()
```

## Return Value

Angle of twist in radians in Direction 2

## Remarks

This property is valid only if:
- ISweepFeatureData::TwistControlType is set to swTwistControlType_e.swTwistControlConstantTwistAlongPath.
- ISweepFeatureData::Direction is set to swSweepDirection_e.swSweepBidirectional.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## See Also

- `ISweepFeatureData.SetD2TwistAngle`
- `ISweepFeatureData.GetTwistAngle`
- `ISweepFeatureData.D2ReverseTwistDir`
