---
type: property
interface: ILoftFeatureData
member: StartConstraintDraftAngle
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: false
---

# ILoftFeatureData.StartConstraintDraftAngle

Gets or sets the angle of the draft for the start constraint of the loft feature.

## Signature

```csharp
System.Double StartConstraintDraftAngle {get; set;}
```

## Return Value

Draft angle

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
- `ILoftFeatureData.ReverseEndTangentDirection`
- `ILoftFeatureData.ReverseStartTangentDirection`
- `ILoftFeatureData.StartConstraintApplyToAll`
- `ILoftFeatureData.StartConstraintDraftAngleDirection`
- `ILoftFeatureData.StartTangencyType`
- `ILoftFeatureData.StartTangentLength`
- `ILoftFeatureData.MaintainTangency`
