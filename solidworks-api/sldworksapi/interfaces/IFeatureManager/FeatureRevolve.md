---
type: method
interface: IFeatureManager
member: FeatureRevolve
returns: Feature
docset: sldworksapi
deprecated: true
since_version: 2003 SP0
categories: [features]
---

# IFeatureManager.FeatureRevolve

Obsolete. Superseded by IFeatureManager::FeatureRevolve2.

## Signature

```csharp
Feature FeatureRevolve(System.Double Angle, System.Boolean ReverseDir, System.Double Angle2, System.Int32 RevType, System.Int32 Options, System.Boolean Merge, System.Boolean UseFeatScope, System.Boolean UseAutoSel)
```

## Parameters

- `Angle` (System.Double): Angle of revolution in radians
- `ReverseDir` (System.Boolean): True reverses the angle direction, false does not
- `Angle2` (System.Double): Angle of revolution in radians
- `RevType` (System.Int32): Type of revolution as defined in swRevolveType_e
- `Options` (System.Int32): Additional control as defined in swRevolveOptions_e
- `Merge` (System.Boolean): True to merge the results in a multibody part, false to not
- `UseFeatScope` (System.Boolean): True if the feature only affects selected bodies, false if the feature affects all bodies
- `UseAutoSel` (System.Boolean): True to automatically select all bodies and have the feature affect those bodies, false to select the bodies or components the feature affects (see Remarks)

## Return Value

Pointer to the IFeature object

## Remarks

To select an axis for a revolve feature, first call IModelDocExtension::SelectByID2 with Mark set to 4. When UseAutoSel is false, the user must select the bodies or components that the feature will affect.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IRevolveFeatureData2`
- `IFeatureManager.FeatureRevolveCut2`
- `IFeatureManager.FeatureRevolveThin`
- `IFeatureManager.FeatureRevolveThinCut`
