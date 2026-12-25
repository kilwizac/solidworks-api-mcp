---
type: property
interface: ISweepFeatureData
member: PathAlignmentType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: false
---

# ISweepFeatureData.PathAlignmentType

Gets or sets the alignment of the sweep path in this sweep feature.

## Signature

```csharp
System.Int32 PathAlignmentType {get; set;}
```

## Return Value

Sweep path alignment as defined in swTangencyType_e:
- swTangencyAllFaces
- swTangencyDirectionVector
- swTangencyNone

## Remarks

| For user interface option... |  | Set... |  |
|---|---|---|---|
| Profile Orientation set to... | And Profile Twist set to... | ISweepFeatureData::TwistControlType as defined in swTwistControlType_e to... | And ISweepFeatureData::PathAlignmentType as defined in swTangencyType_e to... |
| Follow Path | None | swTwistControlFollowPath | swTangencyNone |
| Follow Path | Specify Twist Value | swTwistControlConstantTwistAlongPath | swTangencyNone |
| Follow Path | Specify Direction Vector | swTwistControlFollowPath | swTangencyDirectionVector; call ISweepFeatureData::SetPathAlignmentDirectionVector to specify the direction vector |
| Follow Path | Follow Path and First Guide Curve (option appears with at least one guide curve) | swTwistControlFollowPathFirstGuideCurve | swTangencyNone |
| Follow Path | Follow Path and First and Second Guide Curves (option appears with at least two guide curves) | swTwistControlFollowFirstSecondGuideCurves | swTangencyNone |
| Follow Path | Tangent to Adjacent Faces | swTwistControlFollowPath | swTangencyAllFaces |
| Follow Path | Minimum Twist (available only with a 3D path) | swTwistControlFollowPath | swMinimumTwist |
| Follow Path | Natural | swTwistControlFollowPath | swTangencyNone |
| Keep Normal Constant | None | swTwistControlKeepNormalConstant | swTangencyNone |
| Keep Normal Constant | Specify Twist Value | swTwistControlConstantTwistAlongPath + swTwistControlKeepNormalConstant | swTangencyNone |

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

See the ISweepFeatureData examples.

## See Also

- `ISweepFeatureData.GetPathAlignmentDirectionVector`
- `ISweepFeatureData.GetPathType`
