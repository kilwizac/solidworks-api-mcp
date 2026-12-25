---
type: method
interface: IFeatureManager
member: GetFreezeLocation
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [features]
---

# IFeatureManager.GetFreezeLocation

Gets the location of the freeze bar in the FeatureManager design tree.

## Signature

```csharp
Feature GetFreezeLocation()
```

## Return Value

IFeature; Null, if the freeze bar is at the top of the FeatureManager design tree

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Move Freeze Bar (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Freeze_Bar_Example_VB.htm)
- [Move Freeze Bar (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Freeze_Bar_Example_VBNET.htm)
- [Move Freeze Bar (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Freeze_Bar_Example_CSharp.htm)

## See Also

- `IFeatureManager.EditFreeze`
- `IModelDocExtension.NeedsRebuild2`
- `IModelDocExtension.UpdateFrozenFeatures`
- `IFeature.HasFrozenUpdatePending`
- `IFeature.IsFrozen`
- `IFeature.MoveFreezeBarTo`
- `IFeature.IsHiddenLock`
