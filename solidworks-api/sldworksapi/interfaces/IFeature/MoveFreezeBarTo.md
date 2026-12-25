---
type: method
interface: IFeature
member: MoveFreezeBarTo
returns: System.Int32
docset: sldworksapi
deprecated: true
since_version: 2012 SP0
categories: [features]
---

# IFeature.MoveFreezeBarTo

Obsolete. Superseded by IFeature::MoveFreezeBarTo2.

## Signature

```csharp
System.Int32 MoveFreezeBarTo(System.Int32 Location, System.Boolean UpdateAllConfigs)
```

## Parameters

- `Location` (System.Int32):

  - swMoveFreezeBarTo_e.swMoveFreezeBarToBeforeFeature
    -or-

  - swMoveFreezeBarTo_e.swMoveFreezeBarToAfterFeature
- `UpdateAllConfigs` (System.Boolean): True to update all configurations, false to not

## Return Value

0 indicates that the freeze bar did not move to the specified location in the FeatureManager design tree; a non-0 value indicates that the freeze bar did move to the specified location in the FeatureManager design tree

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## See Also

- `IModelDocExtension.UpdateFrozenFeatures`
- `IFeature.HasFrozenUpdatePending`
- `IModelDocExtension.NeedsRebuild2`
- `IFeature.IsFrozen`
- `IFeatureManager.EditFreeze`
- `IFeatureManager.GetFreezeLocation`
- `IFeature.IsHiddenLock`
