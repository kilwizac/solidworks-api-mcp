---
type: property
interface: ILoftFeatureData
member: EndConstraintDraftAngleDirection
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: false
---

# ILoftFeatureData.EndConstraintDraftAngleDirection

Gets or sets the direction of the angle of the draft for the end constraint for the loft feature.

## Signature

```csharp
System.Boolean EndConstraintDraftAngleDirection {get; set;}
```

## Return Value

True if the direction of the draft angle is reversed, false if not

## Remarks

This property is only valid if ILoftFeatureData::StartConstraintApplyToAll and ILoftFeatureData::EndConstraintApplyToAll are True.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ILoftFeatureData.EndConstraintDraftAngle`
- `ILoftFeatureData.StartConstraintDraftAngle`
- `ILoftFeatureData.StartConstraintDraftAngleDirection`
- `ILoftFeatureData.GetGuideTangencyType`
- `ILoftFeatureData.SetGuideTangencyType`
- `ILoftFeatureData.EndTangencyType`
- `ILoftFeatureData.EndTangentLength`
- `ILoftFeatureData.MaintainTangency`
- `ILoftFeatureData.ReverseEndTangentDirection`
- `ILoftFeatureData.ReverseStartTangentDirection`
- `ILoftFeatureData.StartTangencyType`
- `ILoftFeatureData.StartTangentLength`
