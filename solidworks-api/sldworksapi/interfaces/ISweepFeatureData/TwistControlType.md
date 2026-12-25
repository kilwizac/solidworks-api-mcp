---
type: property
interface: ISweepFeatureData
member: TwistControlType
returns: System.Int16
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# ISweepFeatureData.TwistControlType

Gets or sets the type of twist control for this sweep feature.

## Signature

```csharp
System.Int16 TwistControlType {get; set;}
```

## Return Value

Twist control as defined in swTwistControlType_e (see Remarks)

## Remarks

| For user interface options... |  | Set... |  |
|---|---|---|---|
| Profile Orientation set to... | And Profile Twist set to... | ISweepFeatureData::TwistControlType as defined in swTwistControlType_e to... | And ISweepFeatureData::PathAlignmentType as defined in swTangencyType_e to... |
| Follow Path | None | swTwistControlFollowPath | swTangencyNone |
| Follow Path | Specify Twist Value | swTwistControlConstantTwistAlongPath | swTangencyNone |
| Follow Path | Specify Direction Vector | swTwistControlFollowPath | swTangencyDirectionVector |
| Follow Path | Follow Path and First Guide Curve (option appears with at least one guide curve) | swTwistControlFollowPathFirstGuideCurve | swTangencyNone |
| Follow Path | Follow Path and First and Second Guide Curves (option appears with at least two guide curves) | swTwistControlFollowFirstSecondGuideCurves | swTangencyNone |
| Follow Path | Tangent to Adjacent Faces | swTwistControlFollowPath | swTangencyAllFaces |
| Follow Path | Minimum Twist (available only with a 3D path) | swTwistControlFollowPath | swMinimumTwist |
| Follow Path | Natural | swTwistControlFollowPath | swTangencyNone |
| Keep Normal Constant | None | swTwistControlKeepNormalConstant | swTangencyNone |
| Keep Normal Constant | Specify Twist Value | swTwistControlConstantTwistAlongPath + swTwistControlKeepNormalConstant | swTangencyNone |

If you specify this property with swTwistControlType_e.swTwistControlConstantTwistAlongPath to specify profile twist values, you must set ISweepFeatureData::AlignWithEndFaces to false.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

See the ISweepFeatureData examples.

## See Also

- `ISweepFeatureData.GetTwistAngle`
- `ISweepFeatureData.SetTwistAngle`
- `ISweepFeatureData.D1ReverseTwistDir`
- `ISweepFeatureData.D2ReverseTwistDir`
- `ISweepFeatureData.GetD2TwistAngle`
- `ISweepFeatureData.SetD2TwistAngle`
