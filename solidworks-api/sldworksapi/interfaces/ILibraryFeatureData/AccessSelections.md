---
type: method
interface: ILibraryFeatureData
member: AccessSelections
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features, selections]
---

# ILibraryFeatureData.AccessSelections

Gains access to selections that define this library feature.

## Signature

```csharp
System.Boolean AccessSelections(ModelDoc2 PTopDoc, Component2 PComponent)
```

## Parameters

- `PTopDoc` (ModelDoc2): Top-level document (see Remarks)
- `PComponent` (Component2): Component in which the feature is to be modified (see Remarks)

## Return Value

True if the selections were successfully accessed, false if not

## Remarks

| To modify a feature in a... | Then... |
|---|---|
| Part | PTopDoc argument is the IModelDoc2 for the part; PComponent argument is NULL |
| Assembly | PTopDoc is the IModelDoc2 object for the assembly; PComponent argument is the IComponent2 object in which the feature is to be modified |

This method puts the model into a rollback state to allow access to the selections that define this feature. You must use either of the following methods to restore the rollback state:
- IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you modified the feature
- ILibraryFeatureData::ReleaseSelectionAccess if you did not

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Get Library Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Library_Feature_Data_Example_VB.htm)
- [Get Library Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Library_Feature_Data_Example_VBNET.htm)
- [Get Library Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Library_Feature_Data_Example_CSharp.htm)
