---
type: method
interface: IFeatureManager
member: GetFeatureTreeRootItem2
returns: TreeControlItem
docset: sldworksapi
deprecated: false
since_version: 2012 SP4
categories: [features]
---

# IFeatureManager.GetFeatureTreeRootItem2

Gets the root item of the FeatureManager design tree in the specified pane.

## Signature

```csharp
TreeControlItem GetFeatureTreeRootItem2(System.Int32 WhichPane)
```

## Parameters

- `WhichPane` (System.Int32): FeatureManager design tree pane as defined in swFeatMgrPane_e

## Return Value

ITreeControlItem

## Availability

SOLIDWORKS 2012 SP04, Revision 20.4

## Examples

- [Expand or Collapse FeatureManager Design Tree Nodes (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Expand_and_Collapse_FeatureManager_Design_Tree_Nodes_VB.htm)
- [Expand or Collapse FeatureManager Design Tree Nodes (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Expand_and_Collapse_FeatureManager_Design_Tree_Nodes_Example_VBNET.htm)
- [Expand or Collapse FeatureManager Design Tree Nodes (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Expand_and_Collapse_FeatureManager_Design_Tree_Nodes_Example_CSharp.htm)
