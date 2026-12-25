---
type: method
interface: IFeatureManager
member: ExpandFeature
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [features]
---

# IFeatureManager.ExpandFeature

Expands the specified component in the specified FeatureManager design tree pane.

## Signature

```csharp
System.Boolean ExpandFeature(System.Object Component, System.String FeatureName, System.Int32 WhichPane)
```

## Parameters

- `Component` (System.Object): Component
- `FeatureName` (System.String): Name of a feature in Component
- `WhichPane` (System.Int32): FeatureManager design tree pane in which to expand Component as defined in swFeatMgrPane_e

## Return Value

True if the specified component is expanded in the specified FeatureManager design tree pane, false if not

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Expand Component in Specified FeatureManager Design Tree Pane (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Expand_Component_in_Specified_FeatureManager_Design_Tree_Pane_Example_CSharp.htm)
- [Expand Component in Specified FeatureManager Design Tree Pane (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Expand_Component_in_Specified_FeatureManager_Design_Tree_Pane_Example_VBNET.htm)
- [Expand Component in Specified FeatureManager Design Tree Pane (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Expand_Component_in_Specified_FeatureManager_Design_Tree_Pane_Example_VB.htm)

## See Also

- `ITreeControlItem.Expanded`
