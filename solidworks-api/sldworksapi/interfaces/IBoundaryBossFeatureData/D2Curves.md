---
type: property
interface: IBoundaryBossFeatureData
member: D2Curves
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features]
readonly: false
---

# IBoundaryBossFeatureData.D2Curves

Gets or sets the curves for Direction 2 for this boundary feature.

## Signature

```csharp
System.Object D2Curves {get; set;}
```

## Return Value

Array of curves for Direction 2 (see Remarks)

## Remarks

Sketch curves, faces, or edges can be used to create the boundary feature. Boundary features are

created based on the order of the curve selection.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `IBoundaryBossFeatureData.D1CurveInfluence`
- `IBoundaryBossFeatureData.D1Curves`
- `IBoundaryBossFeatureData.D2CurveInfluence`
- `IBoundaryBossFeatureData.GetTangentInfluence`
- `IBoundaryBossFeatureData.SetTangentInfluence`
- `IBoundaryBossFeatureData.TrimByD1`
