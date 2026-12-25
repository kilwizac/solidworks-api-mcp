---
type: method
interface: ICircularPatternFeatureData
member: SetFeatureScope
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [features]
---

# ICircularPatternFeatureData.SetFeatureScope

Sets the feature scope, whether to autoselect the affected bodies, and the affected bodies in this circular pattern feature.

## Signature

```csharp
System.Boolean SetFeatureScope(System.Boolean FeatureScopeOption, System.Boolean AutoSelectBodies, System.Object Bodies)
```

## Parameters

- `FeatureScopeOption` (System.Boolean): True (default) to specify affected bodies, false to apply the pattern to all bodies every time the feature regenerates (see Remarks)
- `AutoSelectBodies` (System.Boolean): True (default) to automatically select all bodies intersected by this pattern feature, false to specify affected bodies (see Remarks)
- `Bodies` (System.Object): Array of bodies to be affected; valid only if FeatureScopeOption is true and AutoSelectBodies is false

## Return Value

True if feature scope set successfully, false if not (see Remarks)

## Remarks

If this method returns false, then default values for FeatureScopeOption and AutoSelectBodies are set. A subsequent call to IFeatureManager::CreateFeature creates the feature with a FeatureScopeOption of true and an AutoSelectBodies of true.

After calling IFeature::ModifyDefinition, call IFeature::GetErrorCode2 to determine what's wrong and then take necessary remedial action.

For more information, see the Circular Pattern PropertyManager topic in the SOLIDWORKS Design user-interface help.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0

## See Also

- `ICircularPatternFeatureData.AutoSelect`
- `ICircularPatternFeatureData.FeatureScope`
- `ICircularPatternFeatureData.FeatureScopeBodies`
