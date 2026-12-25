---
type: method
interface: IPartingLineFeatureData
member: AccessSelections
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, selections]
---

# IPartingLineFeatureData.AccessSelections

Gains access to the selections that describe the parting line feature.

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
| Part | TopDoc argument is the IModelDoc2 for the part; Component argument is Nothing or null |
| Assembly | TopDoc is the IModelDoc2 object for the assembly; Component argument is the IComponent2 object in which the feature is to be modified |

This method puts the model into a rollback state to allow access to the selections that define this feature. You must use either of the following methods to restore the rollback state:
- IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you modified the feature
- IPartingLineFeatureData::ReleaseSelectionAccess if you did not

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Set Options for Parting Line (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Split_Faces_Option_for_Parting_Line_Example_VB.htm)
- [Get and Set Parting Line Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Parting_Line_Feature_Data_Example_CSharp.htm)
- [Get and Set Parting Line Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Parting_Line_Feature_Data_Example_VBNET.htm)
- [Get and Set Parting Line Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Parting_Line_Feature_Data_Example_VB.htm)
