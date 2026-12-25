---
type: property
interface: ILoftFeatureData
member: EndConstraintDraftAngle
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: false
---

# ILoftFeatureData.EndConstraintDraftAngle

Gets or sets the draft angle for the end constraint for the loft feature.

## Signature

```csharp
System.Double EndConstraintDraftAngle {get; set;}
```

## Return Value

Draft angle

## Remarks

This property is only valid if ILoftFeatureData::StartConstraintApplyToAll and ILoftFeatureData::EndConstraintApplyToAll are True.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ILoftFeatureData.EndConstraintDraftAngleDirection`
- `ILoftFeatureData.StartConstraintDraftAngle`
- `ILoftFeatureData.StartConstraintDraftAngleDirection`
- `ILoftFeatureData.StartTangentLength`
- `ILoftFeatureData.StartTangencyType`
- `ILoftFeatureData.ReverseStartTangentDirection`
- `ILoftFeatureData.ReverseEndTangentDirection`
- `ILoftFeatureData.MaintainTangency`
- `ILoftFeatureData.EndTangentLength`
- `ILoftFeatureData.EndTangencyType`
- `ILoftFeatureData.SetGuideTangencyType`
- `ILoftFeatureData.GetGuideTangencyType`
