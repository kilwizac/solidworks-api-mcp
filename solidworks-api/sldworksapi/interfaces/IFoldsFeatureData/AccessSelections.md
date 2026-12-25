---
type: method
interface: IFoldsFeatureData
member: AccessSelections
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features, selections]
---

# IFoldsFeatureData.AccessSelections

Gains access to the selections that describe this fold feature.

## Signature

```csharp
System.Boolean AccessSelections(System.Object TopDoc, System.Object Component)
```

## Parameters

- `TopDoc` (System.Object): Top-level document (see Remarks)
- `Component` (System.Object): Component in which the feature is to be modified (see Remarks)

## Return Value

True if the selections are successfully accessed, false if not

## Remarks

| To modify a feature in a... | Then... |
|---|---|
| Part | TopDoc argument is the IModelDoc2 for the part; Component argument is NULL |
| Assembly | TopDoc is the IModelDoc2 object for the assembly; Component argument is the IComponent2 object in which the feature is to be modified |

This method puts the model into a rollback state to allow access to the selections that define this feature. You must use either of the following methods to restore the rollback state:
- IFeature::ModifyDefinition if you modified the feature
- IFoldsFeatureData::ReleaseSelectionAccess if you did not

## Availability

SOLIDWORKS 2001 SP2, Revision Numbe 9.2

## Examples

- [Insert and Access Fold Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Access_Fold_Feature_Example_CSharp.htm)
- [Insert and Access Fold Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Access_Fold_Feature_Example_VBNET.htm)
- [Insert and Access Fold Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Access_Fold_Feature_Example_VB.htm)

## See Also

- `IFoldsFeatureData.IAccessSelections2`
