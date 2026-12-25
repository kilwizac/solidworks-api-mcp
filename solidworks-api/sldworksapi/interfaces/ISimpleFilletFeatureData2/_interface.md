---
type: interface
interface: ISimpleFilletFeatureData2
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [features]
---

# ISimpleFilletFeatureData2

Allows access to a simple fillet feature.

## Remarks

To create a simple fillet feature:
1. Call IFeatureManager::CreateDefinition, passing Type = swFeatureNameID_e.swFmFillet, to create an instance of ISimpleFilletFeatureData2.
2. Initialize the fillet/chamfer to a simple fillet type as follows:
   | For... | Call ISimpleFilletFeatureData2::Initialize, passing FilletType = swSimpleFilletType_e... |
   |---|---|
   | Constant radius fillet; Offset face chamfer | swConstRadiusFillet |
   | Face fillet; Face-face chamfer | swFaceFillet |
   | Full round fillet | swFullRoundFillet |
3. Complete the fillet/chamfer type specification by specifying a feature fillet profile type:
   | For... | Set ISimpleFilletFeatureData2::ConicTypeForCrossSectionProfile; to swFeatureFilletProfileType_e.... |
   |---|---|
   | Constant radius fillet | swFeatureFilletCircular (symmetric or asymmetric); swFeatureFilletConicRho (symmetric or asymmetric); swFeatureFilletConicRadius (symmetric) |
   | Offset face chamfer | swFeatureFilletConicRhoZeroChamfer |
   | Face fillet | swFeatureFilletCircular (symmetric, asymmetric, chord width, or hold line); swFeatureFilletConicRho (symmetric, asymmetric, or chord width); swFeatureFilletConicRadius (symmetric or chord width) |
   | Face-face chamfer | swFeatureFilletConicRhoZeroChamfer |
   | Full round fillet | swFeatureFilletCircular |
4. Specify other ISimpleFilletFeatureData2 properties as follows:.
   | To create... | You must... |
   |---|---|
   | Constant radius fillet/offset face chamfer | Call IModelDocExtension::SelectByID2 with Mark = 1 to select the edges, faces, features, or loops to fillet. Set ISimpleFilletFeatureData2::OverflowType. (Optional) For both fillets and chamfers, set ISimpleFilletFeatureData2::KeepFeatures and ISimpleFilletFeatureData2::PropagateToTangentFaces. (Optional) For fillets only, set ISimpleFilletFeatureData2::RoundCorners, ISimpleFilletFeatureData2::ConstantWidth, and ISimpleFilletFeatureData2::CurvatureContinuous (if set to true, then ISimpleFilletFeatureData2::RoundCorners and ISimpleFilletFeatureData2::ConicTypeForCrossSectionProfile are not valid). If a symmetric fillet/chamfer:    - For fillets or chamfers, set ISimpleFilletFeatureData2::DefaultRadius to a default fillet radius or chamfer offset distance.    - For fillets, if ISimpleFilletFeatureData2::CurvatureContinuous is false and ISimpleFilletFeatureData2::ConicTypeForCrossSectionProfile is set to swFeatureFilletCircular, then you can set ISimpleFilletFeatureData2::IsMultipleRadius. If MultipleRadius is set to true, then you can call ISimpleFilletFeatureData2::SetRadius to specify multiple edge radii. If ISimpleFilletFeatureData2::CurvatureContinuous is false and ISimpleFilletFeatureData2::ConicTypeForCrossSectionProfile is set to swFeatureFilletConicRho or swFeatureFilletConicRadius, set ISimpleFilletFeatureData2::DefaultConicRhoOrRadius to a conic rho value between 0.05 and 0.95, inclusive, or a conic radius value, respectively.    - For chamfers, if ISimpleFilletFeatureData2::IsMultipleRadius is set to true, then you can call ISimpleFilletFeatureData2::SetRadius to set multiple offset distances. If an asymmetric fillet/chamfer:    - Set ISimpleFilletFeatureData2::AsymmetricFillet. Set ISimpleFilletFeatureData2::DefaultRadius to the fillet Distance 1 radius or chamfer Offset Distance 1. Set ISimpleFilletFeatureData2::DefaultDistance to the fillet Distance 2 radius or chamfer Offset Distance 2. For fillets only, if ISimpleFilletFeatureData2::CurvatureContinuous is false and ISimpleFilletFeatureData2::ConicTypeForCrossSectionProfile is set to swFeatureFilletConicRho, set ISimpleFilletFeatureData2::DefaultConicRhoOrRadius to a conic rho value between 0.05 and 0.95, inclusive. For more information, see the Constant Size Fillets and Chamfer PropertyManager topics in the SOLIDWORKS Design user-interface help. |
   | Face fillet/face-face chamfer | Call IModelDocExtension::SelectByID2 with: Mark = 2 to select Face Set 1. Mark = 4 to select Face Set 2. (Optional) For both fillets and chamfers, set ISimpleFilletFeatureData2::PropagateToTangentFaces and ISimpleFilletFeatureData2::HelpPoint. (Optional) For fillets only, set ISimpleFilletFeatureData2::CurvatureContinuous (if set to true, then ISimpleFilletFeatureData2::ConicTypeForCrossSectionProfile is not valid). If a symmetric fillet/chamfer:    - Set ISimpleFilletFeatureData2::DefaultRadius for the fillet radius or the chamfer offset distance.    - For fillets only, if ISimpleFilletFeatureData2::CurvatureContinuous is false and ISimpleFilletFeatureData2::ConicTypeForCrossSectionProfile is set to swFeatureFilletConicRho or swFeatureFilletConicRadius, set ISimpleFilletFeatureData2::DefaultConicRhoOrRadius to a conic rho or conic radius value. If a chord width fillet/chamfer:    - Set ISimpleFilletFeatureData2::DefaultRadius to set the chord width.    - For fillets only, if ISimpleFilletFeatureData2::CurvatureContinuous is false and ISimpleFilletFeatureData2::ConicTypeForCrossSectionProfile is set to swFeatureFilletConicRho or swFeatureFilletConicRadius, set ISimpleFilletFeatureData2::DefaultConicRhoOrRadius to a conic rho or conic radius value. If an asymmetric fillet/chamfer:    - Set ISimpleFilletFeatureData2::AsymmetricFillet.    - Set ISimpleFilletFeatureData2::DefaultRadius to the fillet Distance 1 radius or the chamfer Offset Distance 1.    - Set ISimpleFilletFeatureData2::DefaultDistance to the fillet Distance 2 radius or the chamfer Offset Distance 2.    - For fillets only, if ISimpleFilletFeatureData2::CurvatureContinuous is false and ISimpleFilletFeatureData2::ConicTypeForCrossSectionProfile is set to swFeatureFilletConicRho, set ISimpleFilletFeatureData2::DefaultConicRhoOrRadius to a conic rho value. If a hold line fillet/chamfer:    - Call IModelDocExtension::SelectByID2 with Mark = 8 to select the hold line edges.    - Set ISimpleFilletFeatureData2::HoldLines to the hold line edges. For more information, see the Face Fillets and Chamfer PropertyManager topics in the SOLIDWORKS Design user-interface help. |
   | Full round fillet | Call IModelDocExtension::SelectByID2 with:    - Mark = 2 to select Face Set 1.    - Mark = 512 to select Center Face Set.    - Mark = 4 to select Face Set 2. (Optional) Set ISimpleFilletFeatureData2::PropagateToTangentFaces. For more information, see the Full Round Fillets topic in the SOLIDWORKS Design user-interface help. |
   | Setback fillet | Follow the instructions above to create a constant radius fillet. Use the setback methods on ISimpleFilletFeatureData2 to set the setback distances from setback vertices of fillet corners. For more information, see the Constant Size Fillets topic in the SOLIDWORKS Design user-interface help. |
   | Partial edge fillet/chamfer | Follow the instructions above to create a constant radius fillet or offset face chamfer. Set ISimpleFilletFeatureData2::EnablePartialEdgeParameters to true. Call ISimpleFilletFeatureData2::GetPartialEdgeFilletData. Set other properties of IPartialEdgeFilletData as required. Call ISimpleFilletFeatureData2::SetPartialEdgeFilletData, passing in the IPartialEdgeFilletData populated in step d. Repeat steps c-e for each edge to partially fillet. For more information, see the Constant Size Fillets and Chamfer PropertyManager topics in the SOLIDWORKS Design user-interface help. |
5. Create the fillet/chamfer feature by calling IFeatureManager::CreateFeature.

For more information about fillets, see the Fillets topic in the SOLIDWORKS Design user-interface help.

See Accessing Selections that Define Features for additional details.

## Examples

- [Get Data for Fillet Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Data_for_Simple_Fillet_Example_VB.htm)
- [Get Data for Fillet Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Data_for_Simple_Fillet_Example_VBNET.htm)
- [Get Data for Fillet Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Data_for_Simple_Fillet_Example_CSharp.htm)
- [Example on the help page of ISimpleFilletFeatureData2](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISimpleFilletFeatureData2.html)

## See Also

- `IChamferFeatureData2`
- `IFeatureManager.FilletXpertChange`
- `IFeatureManager.FilletXpertMakeCorner`
- `IFeatureManager.FilletXpertRemove`
- `IVariableFilletFeatureData2`
- `IPartialEdgeFilletData`

## Accessors

- `IFeature.GetDefinition`
- `IFeatureManager.CreateDefinition`
