---
type: property
interface: ILoftFeatureData
member: StartConstraintApplyToAll
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: false
---

# ILoftFeatureData.StartConstraintApplyToAll

Gets whether a start constraint was applied to this loft feature.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Boolean StartConstraintApplyToAll {get; set;}
```

## Return Value

True if a start constraint was specified, false if not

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
- `ILoftFeatureData.StartConstraintDraftAngle`
- `ILoftFeatureData.StartConstraintDraftAngleDirection`
- `ILoftFeatureData.StartTangencyType`
- `ILoftFeatureData.StartTangentLength`
