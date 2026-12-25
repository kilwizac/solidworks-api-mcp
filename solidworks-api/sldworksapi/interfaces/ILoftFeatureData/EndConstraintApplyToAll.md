---
type: property
interface: ILoftFeatureData
member: EndConstraintApplyToAll
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: false
---

# ILoftFeatureData.EndConstraintApplyToAll

Gets whether an end constraint was applied to this loft feature.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Boolean EndConstraintApplyToAll {get; set;}
```

## Return Value

True if an end constraint was specified, false if not

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ILoftFeatureData.EndConstraintDraftAngle`
- `ILoftFeatureData.EndConstraintDraftAngleDirection`
- `ILoftFeatureData.StartConstraintApplyToAll`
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
