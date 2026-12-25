---
type: method
interface: ICombineBodiesFeatureData
member: AccessSelections
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, selections]
---

# ICombineBodiesFeatureData.AccessSelections

Gains access to the selections that define this combine feature.

## Signature

```csharp
System.Boolean AccessSelections(ModelDoc2 PTopDoc, Component2 PComponent)
```

## Parameters

- `PTopDoc` (ModelDoc2): Top-level document
- `PComponent` (Component2): Component in which the feature is to be modified

## Return Value

True if the selections were successfully accessed

## Remarks

Remarks

| To modify a feature in a... | Then... |
|---|---|
| Part | TopDoc argument is the IModelDoc2 for the part; Component argument is NULL |
| Assembly | TopDoc is the IModelDoc2 object for the assembly; Component argument is the IComponent2 object in which the feature is to be modified |

This method puts the model into a rollback state to allow access to the selections that define this feature. You must use either of the following methods to restore the rollback state:
- IFeature::ModifyDefinition or IFeature::IModifiyDefinition2 if you modified the feature
- ICombineBodiesFeatureData::ReleaseSelectionAccess if you did not

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13

## Examples

- [Combine Bodies (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Combine_Bodies_Example_CSharp.htm)
- [Combine Bodies (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Combine_Bodies_Example_VBNET.htm)
- [Combine Bodies (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Combine_Bodies_Example_VB.htm)
