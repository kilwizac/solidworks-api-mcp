---
type: method
interface: IFeatureManager
member: EditFreeze2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features]
---

# IFeatureManager.EditFreeze2

Moves the freeze bar to the specified location in the FeatureManager design tree.

## Signature

```csharp
System.Int32 EditFreeze2(System.Int32 Location, System.String FeatureName, System.Boolean UpdateAllConfigs, System.Boolean UnlockConfigs)
```

## Parameters

- `Location` (System.Int32): Location as defined in swMoveFreezeBarTo_e
- `FeatureName` (System.String): Name of the feature
- `UpdateAllConfigs` (System.Boolean): True to update all configurations, false to not
- `UnlockConfigs` (System.Boolean): True to unlock configurations, false to not

## Return Value

1 indicates that the freeze bar did not move to the specified location in the FeatureManager design tree; 0 indicates that the freeze bar did move to the specified location in the FeatureManager design tree

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Move Freeze Bar (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Freeze_Bar_Example_VB.htm)
- [Move Freeze Bar (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Freeze_Bar_Example_VBNET.htm)
- [Move Freeze Bar (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Freeze_Bar_Example_CSharp.htm)

## See Also

- `IFeatureManager.GetFreezeLocation`
- `IFeature.HasFrozenUpdatePending`
- `IFeature.IsFrozen`
- `IFeature.MoveFreezeBarTo2`
- `IFeature.IsHiddenLock`
- `IModelDocExtension.NeedsRebuild2`
- `IModelDocExtension.UpdateFrozenFeatures`
