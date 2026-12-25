---
type: method
interface: IJoinFeatureData
member: AccessSelections
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, selections]
---

# IJoinFeatureData.AccessSelections

Gains access to the selections that define this join feature.

## Signature

```csharp
System.Boolean AccessSelections(ModelDoc2 TopDoc, Component2 Component)
```

## Parameters

- `TopDoc` (ModelDoc2): Top-level document (see Remarks)
- `Component` (Component2): Component in which the feature is to be modified (see Remarks)

## Return Value

True if the selections were successfully accessed, false if not

## Remarks

| To modify a feature in a... | Then... |
|---|---|
| Part | TopDoc argument is the IModelDoc2 for the part; Component argument is NULL |
| Assembly | TopDoc is the IModelDoc2 object for the assembly; Component argument is the IComponent2 object in which the feature is to be modified |

This method puts the model into a rollback state to allow access to the selections that define this feature. You must use either of the following methods to restore the rollback state:
- IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you modified the feature
- IJoinFeatureData::ReleaseSelectionAccess if you did not

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Insert Join Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Join_Feature_Example_CSharp.htm)
- [Insert Join Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Join_Feature_Example_VBNET.htm)
- [Insert Join Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Join_Feature_Example_VB.htm)
