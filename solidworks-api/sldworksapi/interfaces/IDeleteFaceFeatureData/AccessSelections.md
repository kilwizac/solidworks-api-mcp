---
type: method
interface: IDeleteFaceFeatureData
member: AccessSelections
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [features, geometry, selections]
---

# IDeleteFaceFeatureData.AccessSelections

Allows access to the selections that describe the DeleteFace feature.

## Signature

```csharp
System.Boolean AccessSelections(System.Object TopDoc, System.Object Component)
```

## Parameters

- `TopDoc` (System.Object): Top-level document
- `Component` (System.Object): Component in which the feature is to be modified

## Return Value

True if the selections were successfully accessed, false if not

## Remarks

| To modify a feature in a... | Then... |
|---|---|
| Part | TopDoc argument is the IModelDoc2 for the part; Component argument is NULL |
| Assembly | TopDoc argument is the ModelDoc2 object for the assembly; Component argument is the IComponent2 object in which the feature is to be modified |

This method puts the model into a rollback state to allow access to the selections that define this feature. You must use either of the following methods to restore the rollback state:
- IFeature::ModifyDefinition if you modified the feature
- IDeleteFaceFeatureData::ReleaseSelectionAccess if you did not

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Insert and Change DeleteFace Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Change_DeleteFace_Feature_Example_CSharp.htm)
- [Insert and Change DeleteFace Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Change_DeleteFace_Feature_Example_VBNET.htm)
- [Insert and Change DeleteFace Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Change_DeleteFace_Feature_Example_VB.htm)

## See Also

- `IDeleteFaceFeatureData.IAccessSelections`
