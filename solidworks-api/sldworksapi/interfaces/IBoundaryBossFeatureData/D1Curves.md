---
type: property
interface: IBoundaryBossFeatureData
member: D1Curves
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features]
readonly: false
---

# IBoundaryBossFeatureData.D1Curves

Gets or sets the curves for Direction 1 for this boundary feature.

## Signature

```csharp
System.Object D1Curves {get; set;}
```

## Return Value

Array of curves for Direction 1 (see Remarks)

## Remarks

Sketch curves, faces, or edges can be used to create the boundary feature. Boundary features are

created based on the order of the curve selection.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Insert Boundary Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Boundary_Feature_Example_CSharp.htm)
- [Insert Boundary Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Boundary_Feature_Example_VBNET.htm)
- [Insert Boundary Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Boundary_Feature_Example_VB.htm)

## See Also

- `IBoundaryBossFeatureData.D1CurveInfluence`
- `IBoundaryBossFeatureData.D2CurveInfluence`
- `IBoundaryBossFeatureData.D2Curves`
- `IBoundaryBossFeatureData.TrimByD1`
- `IBoundaryBossFeatureData.GetTangentInfluence`
- `IBoundaryBossFeatureData.SetTangentInfluence`
