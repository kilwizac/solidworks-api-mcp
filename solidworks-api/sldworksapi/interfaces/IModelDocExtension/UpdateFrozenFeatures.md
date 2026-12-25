---
type: method
interface: IModelDocExtension
member: UpdateFrozenFeatures
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [core, features, ui]
---

# IModelDocExtension.UpdateFrozenFeatures

Updates frozen features of the model.

## Signature

```csharp
System.Int32 UpdateFrozenFeatures(System.Boolean UpdateAllConfigs)
```

## Parameters

- `UpdateAllConfigs` (System.Boolean): True to update all configurations, false to not

## Return Value

Number of frozen features updated

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## See Also

- `IFeature.HasFrozenUpdatePending`
- `IFeature.IsFrozen`
- `IFeature.MoveFreezeBarTo`
- `IFeatureManager.EditFreeze`
- `IFeatureManager.GetFreezeLocation`
- `IModelDocExtension.NeedsRebuild2`
- `IFeature.IsHiddenLock`
