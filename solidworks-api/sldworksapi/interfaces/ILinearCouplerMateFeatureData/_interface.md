---
type: interface
interface: ILinearCouplerMateFeatureData
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [assemblies, features]
---

# ILinearCouplerMateFeatureData

Allows access to linear/linear coupler mate feature data.

## Remarks

A linear/linear coupler mate establishes a relationship between the translation of one component and the translation of another component.

IMateFeatureData is the parent of this advanced mate interface.

To create a linear/linear coupler mate:
1. Follow general instructions in the IAssemblyDoc::CreateMate Remarks.
2. Specify ILinearCouplerMateFeatureData::MateEntity1 and ILinearCouplerMateFeatureData::MateEntity2.
3. Specify other properties of the LinearCouplerMateFeatureData object as required.

To edit a linear/linear coupler mate:
1. Access its feature and call IFeature::GetDefinition to get the MateFeatureData object.
2. Cast the MateFeatureData object to a LinearCouplerMateFeatureData object.
3. Modify the LinearCouplerMateFeatureData object.
4. Call IFeature::ModifyDefinition.

To delete a linear/linear coupler mate, use IModelDocExtension::DeleteSelection2.

## Availability

Listed as new in SOLIDWORKS 2018 SP0 by the release notes.

## Examples

- [Create and Edit Linear-Linear Coupler Mate (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Linear_Coupler_Mate_Example_VB.htm)
- [Create and Edit Linear-Linear Coupler Mate (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Linear_Coupler_Mate_Example_CSharp.htm)
