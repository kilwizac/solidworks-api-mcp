---
type: method
interface: ISweepFeatureData
member: SetD2TwistAngle
returns: void
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
---

# ISweepFeatureData.SetD2TwistAngle

Sets the twist angle in Direction 2 of this bidirectional sweep feature.

## Signature

```csharp
void SetD2TwistAngle(System.Double Angle)
```

## Parameters

- `Angle` (System.Double): Angle of twist in radians in Direction 2

## Remarks

This property is valid only if:
- ISweepFeatureData::TwistControlType is set to swTwistControlType_e.swTwistControlConstantTwistAlongPath.
- ISweepFeatureData::Direction is set to swSweepDirection_e.swSweepBidirectional.

In the Sweep PropertyManager, you can specify revolutions, degrees, or radians. To specify Angle, you must convert revolutions and degrees to radians:

1 revolution = 360 degrees = 2*pi = 6.28319 radians

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [ISweepFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISweepFeatureData.html)

## See Also

- `ISweepFeatureData.GetD2TwistAngle`
- `ISweepFeatureData.SetTwistAngle`
- `ISweepFeatureData.D2ReverseTwistDir`
