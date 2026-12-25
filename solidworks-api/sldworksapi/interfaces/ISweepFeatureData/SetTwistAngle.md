---
type: method
interface: ISweepFeatureData
member: SetTwistAngle
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# ISweepFeatureData.SetTwistAngle

Sets the angle at which to twist this sweep feature.

## Signature

```csharp
void SetTwistAngle(System.Double Angle)
```

## Parameters

- `Angle` (System.Double): Angle of twist in radians

## Remarks

This method is valid only if ISweepFeatureData::TwistControlType is set to swTwistControlType_e.swTwistControlConstantTwistAlongPath.

In the Sweep PropertyManager, you can specify revolutions, degrees, or radians. To specify Angle, you must convert revolutions and degrees to radians:

1 revolution = 360 degrees = 2*pi = 6.28319 radians

This method sets the angle of twist in radians in Direction 1 of a bidirectional sweep.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2005 SP0 and later

## Examples

- [ISweepFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISweepFeatureData.html)

## See Also

- `ISweepFeatureData.GetTwistAngle`
- `ISweepFeatureData.D1ReverseTwistDir`
- `ISweepFeatureData.SetD2TwistAngle`
