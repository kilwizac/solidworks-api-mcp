---
type: interface
interface: IProjectionCurveFeatureData
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [features]
---

# IProjectionCurveFeatureData

Allows access to a projection curve feature.

## Remarks

To create a projection curve feature:
1. Use IModelDocExtension::SelectByID2 to pre-select the necessary entities using the following Marks:
   - target faces on which to project a sketch = 1
   - sketch to project = 2
   - target sketch on which to project a sketch = 4
   - projection direction entity = 8
2. Call IFeatureManager::CreateDefinition(swFmRefCurve) to access this interface.
3. Set non-entity properties on this interface.
4. Call IFeatureManager::CreateFeature to create the projection curve feature.

See the SOLIDWORKS Help for more information about projection curve features.

## Examples

- [Get Projected Curve (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Projected_Curve_Example_VB.htm)

## Accessors

- `IFeature.GetDefinition`
- `IFeature.IGetDefinition`
- `IFeatureManager.CreateDefinition`
