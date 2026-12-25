---
type: method
interface: IFeature
member: MoveFreezeBarTo2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features]
---

# IFeature.MoveFreezeBarTo2

Moves the freeze bar to the specified location in the FeatureManager design tree.

## Signature

```csharp
System.Int32 MoveFreezeBarTo2(System.Int32 Location, System.Boolean UpdateAllConfigs, System.Boolean UnlockConfigs)
```

## Parameters

- `Location` (System.Int32):

  - swMoveFreezeBarTo_e.swMoveFreezeBarToBeforeFeature
    -or-

  - swMoveFreezeBarTo_e.swMoveFreezeBarToAfterFeature
- `UpdateAllConfigs` (System.Boolean): True to update all configurations, false to not
- `UnlockConfigs` (System.Boolean): True to unlock configurations, false to not

## Return Value

1 indicates that the freeze bar did not move to the specified location in the FeatureManager design tree; 0 indicates that the freeze bar did move to the specified location in the FeatureManager design tree

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `IFeature.IsFrozen`
- `IFeature.HasFrozenUpdatePending`
- `IFeature.IsHiddenLock`
- `IFeatureManager.EditFreeze2`
- `IFeatureManager.GetFreezeLocation`
- `IModelDocExtension.UpdateFrozenFeatures`
- `IModelDocExtension.NeedsRebuild2`
