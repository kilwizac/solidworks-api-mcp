---
type: method
interface: IFeatureManager
member: FeatureLinearPattern4
returns: Feature
docset: sldworksapi
deprecated: true
since_version: 2015 SP0
categories: [features]
---

# IFeatureManager.FeatureLinearPattern4

Obsolete. Superseded by IFeatureManager::FeatureLinearPattern5.

## Signature

```csharp
Feature FeatureLinearPattern4(System.Int32 Num1, System.Double Spacing1, System.Int32 Num2, System.Double Spacing2, System.Boolean FlipDir1, System.Boolean FlipDir2, System.String DName1, System.String DName2, System.Boolean GeometryPattern, System.Boolean VaryInstance, System.Boolean HasOffset1, System.Boolean HasOffset2, System.Boolean CtrlByNum1, System.Boolean CtrlByNum2, System.Boolean FromCentroid1, System.Boolean FromCentroid2, System.Boolean RevOffset1, System.Boolean RevOffset2, System.Double Offset1, System.Double Offset2)
```

## Parameters

- `Num1` (System.Int32): Number of instances of the linear pattern in Direction 1, including the original
- `Spacing1` (System.Double): Spacing in meters between each instance of the linear pattern in Direction 1
- `Num2` (System.Int32): Number of instances of the linear pattern in Direction 2, including the original
- `Spacing2` (System.Double): Spacing in meters between each instance of the linear pattern in Direction 2
- `FlipDir1` (System.Boolean): True to reverse the direction of the linear pattern in Direction 1, false to not
- `FlipDir2` (System.Boolean): True to reverse the direction of the linear pattern in Direction 2, false to not
- `DName1` (System.String): Name of the dimension defining Direction 1
- `DName2` (System.String): Name of the dimension defining Direction 2
- `GeometryPattern` (System.Boolean): True to use geometry pattern, false to not
- `VaryInstance` (System.Boolean): True to vary the dimensions and spacing of individual pattern instances, false to not; valid only if GeometryPattern = false (see Remarks)
- `HasOffset1` (System.Boolean): True if using Offset1 to specify an offset of the pattern seed from a selected reference in Direction 1, false if not
- `HasOffset2` (System.Boolean): True if using Offset2 to specify an offset of the pattern seed from a selected reference in Direction 2, false if not
- `CtrlByNum1` (System.Boolean): True to control pattern spacing using Num1, false to control it using Spacing1; valid only if HasOffset1 is true
- `CtrlByNum2` (System.Boolean): True to control pattern spacing using Num2, false to control it using Spacing2; valid only if HasOffset2 is true
- `FromCentroid1` (System.Boolean): True if Offset1 is measured from the centroid of the seed instance, false if it is measured from a selected reference on the seed instance; valid only if HasOffset1 is true (see Remarks)
- `FromCentroid2` (System.Boolean): True if Offset2 is measured from the centroid of the seed instance, false if it is measured from a selected reference on the seed instance; valid only if HasOffset2 is true (see Remarks)
- `RevOffset1` (System.Boolean): True to reverse the direction of Offset1, false to not; valid only if HasOffset1 is true
- `RevOffset2` (System.Boolean): True to reverse the direction of Offset2, false to not; valid only if HasOffset2 is true
- `Offset1` (System.Double): Offset in meters from a selected reference in Direction 1 (see Remarks); valid only if HasOffset1 is true
- `Offset2` (System.Double): Offset in meters from a selected reference in Direction 2 (see Remarks); valid only if HasOffset2 is true

## Return Value

Linear pattern feature

## Remarks

| If... | To select a feature, use... | To select a component, use... |
|---|---|---|
| Using IModelDocExtension::SelectByID2 to select features and components, ordered selection of the features and components is required | 1 to mark Direction 1, and 2 to mark Direction 2; 4 to mark the features to pattern; 2097152 to mark references for Offset1 and Offset2; 8388608 to mark a seed instance reference when FromCentroid1 or FromCentroid2 is false | 1 to mark the components to pattern; 2 and 4 to mark the directions |
| Directly selecting a feature or component using IFeature::Select2 | 1 to mark Direction 1, and 2 to mark Direction 2; 4 to mark the features to pattern; 2097152 to mark references for Offset1 and Offset2; 8388608 to mark a seed instance reference when FromCentroid1 or FromCentroid2 is false | ISelectData::Mark and IComponent2::Select4; 1 to mark the components to pattern; 2 and 4 to mark the directions |

If VaryInstance = true, then to indicate how to vary the individual pattern instances, decide on the type of pattern and call its corresponding method before calling this method:

| Type | Method |
|---|---|
| Increment | IFeatureManager::InsertVaryInstanceIncrement |
| Override | IFeatureManager::InsertVaryInstanceOverride |

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Create Linear Pattern (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Linear_Pattern_Example_VB.htm)
- [Create Linear Pattern (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Linear_Pattern_Example_VBNET.htm)
- [Create Linear Pattern (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Linear_Pattern_Example_CSharp.htm)

## See Also

- `ILinearPatternFeatureData`
- `ILocalLinearPatternFeatureData`
