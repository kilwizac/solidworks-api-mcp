---
type: method
interface: IScaleFeatureData
member: AccessSelections
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, selections]
---

# IScaleFeatureData.AccessSelections

Gains access to the selections that define this scale feature.

## Signature

```csharp
System.Boolean AccessSelections(System.Object TopDoc, System.Object Component)
```

## Parameters

- `TopDoc` (System.Object): Top-level document (see Remarks)
- `Component` (System.Object): Component in which the feature is to be modified (see Remarks)

## Return Value

True if the selections were successfully accessed, false if not

## Remarks

| To modify a feature in a... | Then... |
|---|---|
| Part | TopDoc argument is the IModelDoc2 for the part; Component argument is NULL |
| Assembly | TopDoc is the IModelDoc2 object for the assembly; Component argument is the IComponent2 object in which the feature is to be modified |

This method puts the model into a rollback state to allow access to the selections that define this feature. You must use either of the following methods to restore the rollback state:
- IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you modified the feature
- IScaleFeatureData::ReleaseSelectionAccess if you did not

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Get Faces Affected By Scale Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Faces_Affected_by_Scale_Feature_Example_VB.htm)

## See Also

- `IScaleFeatureData.IAccessSelections`
