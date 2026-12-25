---
type: property
interface: ISweepFeatureData
member: D2ReverseTwistDir
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: false
---

# ISweepFeatureData.D2ReverseTwistDir

Gets or sets whether to reverse the twist in Direction 2 of this bidirectional sweep feature.

## Signature

```csharp
System.Boolean D2ReverseTwistDir {get; set;}
```

## Return Value

True to reverse the twist in Direction 2, false to not

## Remarks

This property is valid only if:
- ISweepFeatureData::TwistControlType is set to swTwistControlType_e.swTwistControlConstantTwistAlongPath.
- ISweepFeatureData::Direction is set to swSweepDirection_e.swSweepBidirectional.

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [ISweepFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISweepFeatureData.html)

## See Also

- `ISweepFeatureData.D1ReverseTwistDir`
- `ISweepFeatureData.GetD2TwistAngle`
- `ISweepFeatureData.SetD2TwistAngle`
