---
type: property
interface: IVariableFilletFeatureData2
member: CurvatureContinuous
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features]
readonly: false
---

# IVariableFilletFeatureData2.CurvatureContinuous

Gets or sets whether to create a smoother curvature between adjacent surfaces for this variable radius fillet feature.

## Signature

```csharp
System.Boolean CurvatureContinuous {get; set;}
```

## Return Value

True to make curvatures continuous, false to not

## Remarks

This property supersedes any IVariableFilletFeatureData2::ConicTypeForCrossSectionProfile setting. Curvature continuous fillets are smoother than standard fillets because there is no jump in curvature at the boundary.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Create Curvature Continuous Variable Fillet Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Curvature_Continuous_Variable_Fillet_Feature_Example_CSharp.htm)
- [Create Curvature Continuous Variable Fillet Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Curvature_Continuous_Variable_Fillet_Feature_Example_VBNET.htm)
- [Create Curvature Continuous Variable Fillet Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Curvature_Continuous_Variable_Fillet_Feature_Example_VB.htm)
