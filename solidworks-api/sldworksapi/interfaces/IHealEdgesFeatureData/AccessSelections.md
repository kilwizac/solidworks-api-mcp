---
type: method
interface: IHealEdgesFeatureData
member: AccessSelections
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [features, geometry, selections]
---

# IHealEdgesFeatureData.AccessSelections

Gains access to the selections that describe this heal edges feature.

## Signature

```csharp
System.Boolean AccessSelections(ModelDoc2 TopDoc, Component2 Component)
```

## Parameters

- `TopDoc` (ModelDoc2): Top-level document (see Remarks)
- `Component` (Component2): Component in which the feature is to be modified (see Remarks)

## Return Value

True if the selections are accessed, false if not

## Remarks

| To modify a feature in a... | Then... |
|---|---|
| Part | TopDoc argument is the IModelDoc2 for the part; Component argument is Nothing or null |
| Assembly | TopDoc is the IModelDoc2 object for the assembly; Component argument is the IComponent2 object in which the feature is to be modified |

This method puts the model into a rollback state to allow access to the selections that define this feature. You must use either of the following methods to restore the rollback state:
- IFeature::ModifyDefintion or IFeature::IModifyDefinition2 if you modified the feature
- IHealEdgesFeatureData::ReleaseSelectionAccess if you did not

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Modify Heal Edges Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Modify_Heal_Edges_Feature_Example_VB.htm)
- [Get Heal Edges Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Heal_Edges_Feature_Data_Example_CSharp.htm)
- [Get Heal Edges Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Heal_Edges_Feature_Data_Example_VBNET.htm)
- [Get Heal Edges Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Heal_Edges_Feature_Data_Example_VB.htm)
