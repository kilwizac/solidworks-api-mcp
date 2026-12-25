---
type: method
interface: IFeature
member: IsHiddenLock
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [features]
---

# IFeature.IsHiddenLock

Gets whether this feature is the freeze bar.

## Signature

```csharp
System.Boolean IsHiddenLock()
```

## Return Value

True if the freeze bar, false if not

## Remarks

Call this property during FeatureManager tree traversal to locate the position of the freeze bar. During a traversal, the freeze bar has been located if:
- IFeature::Name returns "Freeze***"

-and-

- IFeature::IsHiddenLock returns true

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Move Freeze Bar (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Freeze_Bar_Example_VB.htm)
- [Move Freeze Bar (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Freeze_Bar_Example_VBNET.htm)
- [Move Freeze Bar (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Freeze_Bar_Example_CSharp.htm)

## See Also

- `IFeature.IsFrozen`
- `IFeature.MoveFreezeBarTo`
- `IFeatureManager.EditFreeze`
- `IFeatureManager.GetFreezeLocation`
- `IFeature.HasFrozenUpdatePending`
- `IModelDocExtension.NeedsRebuild2`
- `IModelDocExtension.UpdateFrozenFeatures`
