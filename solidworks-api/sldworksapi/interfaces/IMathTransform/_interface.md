---
type: interface
interface: IMathTransform
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents]
---

# IMathTransform

Provides a simplified interface for manipulating transformation matrix data.

## Remarks

Transformation matrix data:

```
   |a b c . n |
    |d e f . o |
    |g h i . p |
    |j k l . m |
```

The SOLIDWORKS transformation matrix is stored as a homogeneous matrix of 16 elements, ordered as shown. The first 9 elements (a to i) are elements of a 3x3 rotational sub-matrix, the next 3 elements (j,k,l) define a translation vector, and the next 1 element (m) is a scaling factor. The last 3 elements (n,o,p) are unused in this context.

The 3x3 rotational sub-matrix represents 3 axis sets:
- row 1 for x-axis components of rotation
- row 2 for y-axis components of rotation
- row 3 for z-axis components of rotation

The 3 axes are constrained to be orthogonal and unified so that they produce a pure rotational transformation. Reflections can also be added to these axes by setting the components to negative. The rotation sub-matrix coupled with the lower-left translation vector and the lower-right corner scaling factor creates an affine transformation, which is a transformation that preserves lines and parallelism; i.e., maps parallel lines to parallel lines.

If the 3 axis sets of the 3x3 rotational sub-matrix are not orthogonal or unified, then they are automatically corrected according to the following rules:
- If any axis is 0, or any two axes are parallel, or all axes are coplanar, then an identity matrix replaces the rotational sub-matrix.
- All axes are corrected to be of unit length.
- The axes are built to be orthogonal to each other in the prioritized order of Z, X, Y (X is orthogonal to Z, Y is orthogonal to Z and X).

## Examples

- [Get Coordinate System Transform (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Coordinate_System_Transform_Example_VB.htm)
- [Calculate Transformations in Part (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Calculate_Transformations_in_Part_Example_CSharp.htm)
- [Calculate Transformations in Part (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Calculate_Transformations_in_Part_Example_VBNET.htm)
- [Calculate Transformations in Part (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Calculate_Transformations_in_Part_Example_VB.htm)
- [Get Patterned Cosmetic Thread Annotations Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Patterned_Cosmetic_Thread_Annotations_Data_Example_CSharp.htm)
- [Get Patterned Cosmetic Thread Annotations Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Patterned_Cosmetic_Thread_Annotations_Data_Example_VBNET.htm)
- [Get Patterned Cosmetic Thread Annotations Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Patterned_Cosmetic_Thread_Annotations_Data_Example_VB.htm)

## See Also

- `IMathPoint`
- `IMathUtility`
- `IMathVector`
- `IUserUnit`

## Accessors

- `IAnnotation.GetFlipPlaneTransform`
- `IBody2.GetCoincidenceTransform`
- `IBody2.GetOriginalPatternedBody`
- `ICircularPatternFeatureData.GetTransform`
- `ICollision.GetTransforms`
- `ICollisionDetectionGroup.GetTransforms`
- `IComponent2.GetSpecificTransform`
- `IComponent2.GetTotalTransform`
- `IComponent2.PresentationTransform`
- `IComponent2.Transform2`
- `ICosmeticThreadFeatureData.IGetPatternedTransforms`
- `ICosmeticThreadFeatureData.PatternedTransforms`
- `ICThread.IGetPatternedTransforms`
- `ICThread.PatternedTransforms`
- `ICurveDrivenPatternFeatureData.GetTransform`
- `IDerivedPatternFeatureData.GetTransform`
- `IDisplayDimension.GetDefinitionTransform`
- `IInterferenceDetectionMgr.GetComponentsAndTransforms`
- `ILinearPatternFeatureData.GetTransform`
- `ILocalCircularPatternFeatureData.GetTransform`
- `ILocalCurvePatternFeatureData.GetTransform`
- `ILocalLinearPatternFeatureData.GetTransform`
- `ILocalSketchPatternFeatureData.GetTransform`
- `IMacroFeatureData.FeatureTransform`
- `IMacroFeatureData.GetEditTargetTransform`
- `IMacroFeatureData.GetSelections3`
- `IMacroFeatureData.IGetSelections3`
- `IMacroFeatureData.PatternTransform`
- `IMathTransform.Inverse`
- `IMathTransform.IInverse`
- `IMathTransform.Multiply`
- `IMathTransform.IMultiply`
- `IMathUtility.ComposeTransform`
- `IMathUtility.CreateTransform`
- `IMathUtility.ICreateTransform`
- `IMathUtility.CreateTransformRotateAxis`
- `IMathUtility.ICreateTransformRotateAxis`
- `IMirrorPartFeatureData.GetTransform`
- `IMirrorSolidFeatureData.GetTransform`
- `IModelDocExtension.GetCoordinateSystemTransformByName`
- `IModelView.Orientation3`
- `IModelView.Transform`
- `IRefPlane.Transform`
- `ISectionViewData.GetDynamicCenterTransform`
- `ISketch.ModelToSketchTransform`
- `ISketchBlockInstance.BlockToSketchTransform`
- `ISketchPatternFeatureData.GetTransform`
- `ITablePatternFeatureData.GetTransform`
- `IView.ModelToViewTransform`
- `IView3D.Rotation`
