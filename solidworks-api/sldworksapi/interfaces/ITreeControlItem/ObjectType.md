---
type: property
interface: ITreeControlItem
member: ObjectType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2008 SP2
categories: [ui]
readonly: true
---

# ITreeControlItem.ObjectType

Gets the type of SOLIDWORKS object for this item in the FeatureManager design tree.

## Signature

```csharp
System.Int32 ObjectType {get;}
```

## Return Value

Type of SOLIDWORKS object for this item in the FeatureManager design tree as defined by swTreeControlItemType_e

## Remarks

Currently only features and components are supported. Null is returned for sub-components of an assembly loaded hidden with a selective open.

Use ITreeControlItem::Object to get the SOLIDWORKS object associated with this item.

## Availability

SOLIDWORKS 2008 SP2, Revision Number 16.2

## Examples

- [Traverse FeatureManager Design Tree (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_FeatureManager_Design_Tree_VB.htm)
- [Expand or Collapse FeatureManager Design Tree Nodes (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Expand_and_Collapse_FeatureManager_Design_Tree_Nodes_VB.htm)
- [Expand or Collapse FeatureManager Design Tree Nodes (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Expand_and_Collapse_FeatureManager_Design_Tree_Nodes_Example_VBNET.htm)
- [Expand or Collapse FeatureManager Design Tree Nodes (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Expand_and_Collapse_FeatureManager_Design_Tree_Nodes_Example_CSharp.htm)
