---
type: method
interface: IMoveFaceFeatureData
member: AccessSelections
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [features, geometry, selections]
---

# IMoveFaceFeatureData.AccessSelections

Gains access to selections that define this Move Face feature.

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
- IMoveFaceFeatureData::ReleaseSelectionAccess if you did not

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Change Direction Reference of Move Face Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Direction_Reference_of_Move_Face_Feature_Example_VB.htm)
- [Change Faces of Move Face Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Faces_of_Move_Face_Feature_Example_VB.htm)
- [Rotate Move Face Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Move_Face_Feature_Example_VBNET.htm)
- [Create and Modify Move Face Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Move_Face_Feature_Example_CSharp.htm)
