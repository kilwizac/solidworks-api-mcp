---
type: method
interface: IFeatureManager
member: FeatureLinearPattern3
returns: Feature
docset: sldworksapi
deprecated: true
since_version: 2013 SP0
categories: [features]
---

# IFeatureManager.FeatureLinearPattern3

Obsolete. Superseded by IFeatureManager::FeatureLinearPattern4.

## Signature

```csharp
Feature FeatureLinearPattern3(System.Int32 Num1, System.Double Spacing1, System.Int32 Num2, System.Double Spacing2, System.Boolean FlipDir1, System.Boolean FlipDir2, System.String DName1, System.String DName2, System.Boolean GeometryPattern, System.Boolean VaryInstance)
```

## Parameters

- `Num1` (System.Int32): Number of instances of the linear pattern in Direction 1, including the original
- `Spacing1` (System.Double): Spacing between each instance of the linear pattern in Direction 1 in meters
- `Num2` (System.Int32): Number of instances of the linear pattern in Direction 2, including the original
- `Spacing2` (System.Double): Spacing between each instance of the linear pattern in Direction 2 in meters
- `FlipDir1` (System.Boolean): True if you want to reverse the direction of the linear pattern in Direction 1, false if not
- `FlipDir2` (System.Boolean): True if you want to reverse the direction of the linear pattern in Direction 2, false if not
- `DName1` (System.String): Name of the dimension defining Direction 1
- `DName2` (System.String): Name of the dimension defining Direction 2
- `GeometryPattern` (System.Boolean): True to use geometry pattern, false to not
- `VaryInstance` (System.Boolean): True to vary the dimensions and spacing of individual pattern instances, false to not; valid only if GeometryPattern = false (see Remarks)

## Return Value

Feature

## Remarks

| If... | To select a feature, use... | To select a component, use... |
|---|---|---|
| Using IModelDocExtension::SelectByID2 to select features and components, ordered selection of the features and components is required | 1 and 2 to mark the directions; 4 to mark the features to pattern | 1 to mark the components to pattern; 2 and 4 to mark the directions |
| Directly selecting a feature or component | IFeature::Select2 | ISelectData::Mark and IComponent2::Select3 |

If VaryInstance = true, then to indicate how to vary the individual pattern instances, decide on the type of pattern and call its corresponding method before calling this method:

| Type... | Method... |
|---|---|
| Increment | IFeatureManager::InsertVaryInstanceIncrement |
| Override | IFeatureManager::InsertVaryInstanceOverride |

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0

## See Also

- `ILinearPatternFeatureData`
- `ILocalLinearPatternFeatureData`
