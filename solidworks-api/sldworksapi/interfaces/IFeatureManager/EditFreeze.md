---
type: method
interface: IFeatureManager
member: EditFreeze
returns: System.Int32
docset: sldworksapi
deprecated: true
since_version: 2012 SP0
categories: [features]
---

# IFeatureManager.EditFreeze

Obsolete. Superseded by IFeatureManager::EditFreeze2.

## Signature

```csharp
System.Int32 EditFreeze(System.Int32 Location, System.String FeatureName, System.Boolean UpdateAllConfigs)
```

## Parameters

- `Location` (System.Int32): Location as defined in swMoveFreezeBarTo_e
- `FeatureName` (System.String): Name of the feature
- `UpdateAllConfigs` (System.Boolean): True to update all configurations, false to not

## Return Value

0 indicates that the freeze bar did not move to the specified location in the FeatureManager design tree; a non-0 value indicates that the freeze bar did move to the specified location in the FeatureManager design tree

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## See Also

- `IFeatureManager.GetFreezeLocation`
- `IModelDocExtension.NeedsRebuild2`
- `IModelDocExtension.UpdateFrozenFeatures`
- `IFeature.HasFrozenUpdatePending`
- `IFeature.IsFrozen`
- `IFeature.MoveFreezeBarTo`
- `IFeature.IsHiddenLock`
