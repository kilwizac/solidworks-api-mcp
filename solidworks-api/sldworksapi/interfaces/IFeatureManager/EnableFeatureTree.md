---
type: property
interface: IFeatureManager
member: EnableFeatureTree
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
readonly: false
---

# IFeatureManager.EnableFeatureTree

Gets or sets whether or not to update the FeatureManager design tree.

## Signature

```csharp
System.Boolean EnableFeatureTree {get; set;}
```

## Return Value

True to update FeatureManager design tree, false to not

## Remarks

Use this property to temporarily enable or disable the FeatureManager design tree while an add-in is running a series of operations. Temporarily disabling the FeatureManager design tree should increase performance. However, while the FeatureManager design tree is disabled and not being updated, it may become out of date with what is actually in the model.

If an interactive user attempts to interact with the FeatureManager design tree while it is in this out-of-date state, problems could occur. Normally, this should not happen because the add-in should only be disabling the FeatureManager design tree update temporarily and then enabling it immediately after the series of operations completes. However, if there is any possibility that the interactive user could interact with the FeatureManager design tree while it is an out-of-date state, then also use IFeatureManager::EnableFeatureTreeWindow, which prohibits any user interaction with the FeatureManager design tree because the control itself is disabled.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Only Show Selected Components (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Only_Show_Selected_Components_Example_VB.htm)

## See Also

- `IFeatureManager.UpdateFeatureTree`
