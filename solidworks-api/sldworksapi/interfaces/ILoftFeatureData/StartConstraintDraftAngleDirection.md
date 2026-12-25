---
type: property
interface: ILoftFeatureData
member: StartConstraintDraftAngleDirection
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: false
---

# ILoftFeatureData.StartConstraintDraftAngleDirection

Gets or sets the direction of the angle of the draft for the start constraint for the loft feature.

## Signature

```csharp
System.Boolean StartConstraintDraftAngleDirection {get; set;}
```

## Return Value

True if the direction of the draft angle is reversed, false if not

## Remarks

This property is only valid if ILoftFeatureData::StartConstraintApplyToAll and ILoftFeatureData::EndConstraintApplyToAll are True.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ILoftFeatureData.GetGuideTangencyType`
- `ILoftFeatureData.SetGuideTangencyType`
- `ILoftFeatureData.EndConstraintApplyToAll`
- `ILoftFeatureData.EndConstraintDraftAngle`
- `ILoftFeatureData.EndConstraintDraftAngleDirection`
- `ILoftFeatureData.EndTangencyType`
- `ILoftFeatureData.EndTangentLength`
- `ILoftFeatureData.MaintainTangency`
- `ILoftFeatureData.ReverseEndTangentDirection`
- `ILoftFeatureData.ReverseStartTangentDirection`
- `ILoftFeatureData.StartConstraintApplyToAll`
- `ILoftFeatureData.StartConstraintDraftAngle`
- `ILoftFeatureData.StartTangencyType`
- `ILoftFeatureData.StartTangentLength`
