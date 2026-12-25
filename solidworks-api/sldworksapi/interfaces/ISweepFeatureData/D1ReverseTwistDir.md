---
type: property
interface: ISweepFeatureData
member: D1ReverseTwistDir
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: false
---

# ISweepFeatureData.D1ReverseTwistDir

Gets or sets whether to reverse the twist of this sweep feature.

## Signature

```csharp
System.Boolean D1ReverseTwistDir {get; set;}
```

## Return Value

True to reverse the twist, false to not

## Remarks

This property is valid only if ISweepFeatureData::TwistControlType is set to swTwistControlType_e.swTwistControlConstantTwistAlongPath.

This property reverses the twist in Direction 1 of a bidirectional sweep.

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [ISweepFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISweepFeatureData.html)

## See Also

- `ISweepFeatureData.D2ReverseTwistDir`
- `ISweepFeatureData.GetTwistAngle`
- `ISweepFeatureData.SetTwistAngle`
