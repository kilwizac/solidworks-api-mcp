---
type: method
interface: IFeature
member: IsFrozen
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [features]
---

# IFeature.IsFrozen

Gets whether this feature is frozen.

## Signature

```csharp
System.Boolean IsFrozen()
```

## Return Value

True if the feature is frozen, false if not (see Remarks)

## Remarks

When a feature is frozen, you cannot edit the feature and the feature is excluded from rebuilds of the model.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Get Whether Feature is Frozen (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Whether_Feature_is_Locked_Example_VB.htm)
- [Get Whether Feature is Frozen (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Whether_Feature_is_Locked_Example_VBNET.htm)
- [Get Whether Feature is Frozen (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Whether_Feature_is_Locked_Example_CSharp.htm)
- [Move Freeze Bar (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Freeze_Bar_Example_CSharp.htm)
- [Move Freeze Bar (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Freeze_Bar_Example_VBNET.htm)
- [Move Freeze Bar (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Freeze_Bar_Example_VB.htm)

## See Also

- `IModelDocExtension.NeedsRebuild2`
- `IFeature.HasFrozenUpdatePending`
- `IFeature.MoveFreezeBarTo`
- `IFeatureManager.EditFreeze`
- `IFeatureManager.GetFreezeLocation`
- `IModelDocExtension.UpdateFrozenFeatures`
- `IFeature.IsHiddenLock`
- `IFeatureManager.InsertFeatureLock`
