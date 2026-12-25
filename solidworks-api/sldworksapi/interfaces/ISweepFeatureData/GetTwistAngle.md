---
type: method
interface: ISweepFeatureData
member: GetTwistAngle
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# ISweepFeatureData.GetTwistAngle

Gets the angle at which to twist this sweep feature.

## Signature

```csharp
System.Double GetTwistAngle()
```

## Return Value

Angle of twist in radians

## Remarks

This method is valid only if ISweepFeatureData::TwistControlType is set to swTwistControlType_e.swTwistControlConstantTwistAlongPath.

This method gets the angle of twist in radians in Direction 1 of a bidirectional sweep.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.1

## See Also

- `ISweepFeatureData.SetTwistAngle`
- `ISweepFeatureData.D1ReverseTwistDir`
- `ISweepFeatureData.GetD2TwistAngle`
