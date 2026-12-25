---
type: method
interface: IFeature
member: HasFrozenUpdatePending
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [features]
---

# IFeature.HasFrozenUpdatePending

Gets whether this feature has pending freeze updates.

## Signature

```csharp
System.Boolean HasFrozenUpdatePending()
```

## Return Value

True if the feature needs an update, false if not

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Move Freeze Bar (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Freeze_Bar_Example_VB.htm)
- [Move Freeze Bar (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Freeze_Bar_Example_VBNET.htm)
- [Move Freeze Bar (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Freeze_Bar_Example_CSharp.htm)

## See Also

- `IModelDocExtension.NeedsRebuild2`
- `IModelDocExtension.UpdateFrozenFeatures`
- `IFeature.IsFrozen`
- `IFeature.MoveFreezeBarTo`
- `IFeatureManager.EditFreeze`
- `IFeatureManager.GetFreezeLocation`
- `IFeature.IsHiddenLock`
- `IModelDocExtension.ShowPartRebuildIndicators`
