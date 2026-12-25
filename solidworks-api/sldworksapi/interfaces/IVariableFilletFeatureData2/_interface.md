---
type: interface
interface: IVariableFilletFeatureData2
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [features]
---

# IVariableFilletFeatureData2

Allows access to a variable radius fillet feature.

## Remarks

To create a variable fillet feature, follow the instructions in the Remarks section of IFeatureManager::FeatureFillet3.

To edit a variable fillet feature:
1. Call IFeature::GetDefinition.
2. Call IVariableFilletFeatureData2::AccessSelections.
3. Modify properties on this interface as needed and call IFeature::ModifyDefinition.
4. If nothing is modified, call IVariableFilletFeatureData2::ReleaseSelectionAccess.

For more information, read the Variable Size Fillets topic in the SOLIDWORKS Design user-interface help.

## Examples

- [Create Variable Radius Asymmetric Elliptical Fillet (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Asymmetric_Elliptic_Fillets_Example_VB.htm)
- [Create Variable Radius Asymmetric Elliptical Fillet (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Asymmetric_Elliptic_Fillets_Example_VBNET.htm)
- [Create Variable Radius Asymmetric Elliptical Fillet (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Asymmetric_Elliptic_Fillets_Example_CSharp.htm)
- [Create Curvature Continuous Variable Fillet Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Curvature_Continuous_Variable_Fillet_Feature_Example_CSharp.htm)
- [Create Curvature Continuous Variable Fillet Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Curvature_Continuous_Variable_Fillet_Feature_Example_VBNET.htm)
- [Create Curvature Continuous Variable Fillet Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Curvature_Continuous_Variable_Fillet_Feature_Example_VB.htm)

## See Also

- `ISimpleFilletFeatureData2`
- `IChamferFeatureData2`

## Accessors

- `IFeature.GetDefinition`
