---
type: interface
interface: ITreeControlItem
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [ui]
---

# ITreeControlItem

Allows you to traverse items in the FeatureManager design tree exactly as they appear in the FeatureManager design tree.

## Remarks

ITreeControlItem objects are released whenever the FeatureManager design tree is rebuilt (e.g., add or remove features, rebuild the model, etc.).

## Examples

- [Traverse FeatureManager Design Tree (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_FeatureManager_Design_Tree_VB.htm)
- [Expand or Collapse FeatureManager Design Tree Nodes (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Expand_and_Collapse_FeatureManager_Design_Tree_Nodes_VB.htm)
- [Expand or Collapse FeatureManager Design Tree Nodes (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Expand_and_Collapse_FeatureManager_Design_Tree_Nodes_Example_VBNET.htm)
- [Expand or Collapse FeatureManager Design Tree Nodes (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Expand_and_Collapse_FeatureManager_Design_Tree_Nodes_Example_CSharp.htm)

## Accessors

- `IFeatureManager.GetFeatureTreeRootItem`
- `ITreeControlItem.GetFirstChild`
- `ITreeControlItem.GetNext`
- `ITreeControlItem.GetParent`
- `ITreeControlItem.GetPrevious`
- `ITreeControlItem.GetRoot`
