---
type: method
interface: IClosedCornerFeatureData
member: AccessSelections
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features, selections]
---

# IClosedCornerFeatureData.AccessSelections

Gains access to the selections that define this closed corner feature.

## Signature

```csharp
System.Boolean AccessSelections(System.Object TopDoc, System.Object Component)
```

## Parameters

- `TopDoc` (System.Object): Top-level document
- `Component` (System.Object): Component in which the feature is to be modified

## Return Value

True if the selections were successfully accessed

## Remarks

Remarks

| To modify a feature in a... | Then... |
|---|---|
| Part | TopDoc argument is the IModelDoc2 for the part; Component argument is NULL |
| Assembly | TopDoc is the IModelDoc2 object for the assembly; Component argument is the IComponent2 object in which the feature is to be modified |

This method puts the model into a rollback state to allow access to the selections that define this feature. You must use either of the following methods to restore the rollback state:
- IFeature::ModifyDefinition if you modified the feature
- IClosedCornerFeatureData::ReleaseSelectionAccess if you did not

## Availability

SOLIDWORKS 2001 SP2, Revision Number 9.2

## Examples

- [Create and Modify Closed Corner Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Closed_Corner_Feature_Example_CSharp.htm)
- [Create and Modify Closed Corner Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Closed_Corner_Feature_Example_VBNET.htm)
- [Create and Modify Closed Corner Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Closed_Corner_Feature_Example_VB.htm)

## See Also

- `IClosedCornerFeatureData.IAccessSelections2`
