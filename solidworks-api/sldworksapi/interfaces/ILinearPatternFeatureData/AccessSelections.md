---
type: method
interface: ILinearPatternFeatureData
member: AccessSelections
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [features, selections]
---

# ILinearPatternFeatureData.AccessSelections

Gains access to selections used to define the linear pattern feature.

## Signature

```csharp
System.Boolean AccessSelections(System.Object TopDoc, System.Object Component)
```

## Parameters

- `TopDoc` (System.Object): Top-level document (see Remarks)
- `Component` (System.Object): Component in which the feature is to be modified (see Remarks)

## Return Value

True if the selections where successfully accessed, false if not

## Remarks

| To modify a feature in a... | Then... |
|---|---|
| Part | TopDoc argument is the IModelDoc2 for the part; Component argument is NULL |
| Assembly | TopDoc is the IModelDoc2 object for the assembly; Component argument is the IComponent2 object in which the feature is to be modified |

This method puts the model into a rollback state to allow access to the selections that define this feature. You must use either of the following methods to restore the rollback state:
- IFeature::ModifyDefinition if you modified the feature
- ILinearPatternFeatureData::ReleaseSelectionAccess if you did not

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## Examples

- [Get Linear Pattern Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Linear_Pattern_Feature_Data_Example_CSharp.htm)
- [Get Linear Pattern Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Linear_Pattern_Feature_Data_Example_VBNET.htm)
- [Get Linear Pattern Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Linear_Pattern_Feature_Data_Example_VB.htm)

## See Also

- `ILinearPatternFeatureData.IAccessSelections2`
