---
type: method
interface: ICrossBreakFeatureData
member: AccessSelections
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features, selections]
---

# ICrossBreakFeatureData.AccessSelections

Allows access to the selections that define this cross break feature.

## Signature

```csharp
System.Boolean AccessSelections(System.Object TopDoc, System.Object Component)
```

## Parameters

- `TopDoc` (System.Object): Top-level document (see Remarks)
- `Component` (System.Object): Component in which to modify the feature (see Remarks)

## Return Value

True if the selections are successfully accessed, false if not

## Remarks

| To modify a feature in a... | Then... |
|---|---|
| Part | TopDoc argument is the IModelDoc2 for the part; Component argument is Nothing or null |
| Assembly | TopDoc is the IModelDoc2 object for the assembly; Component argument is the IComponent2 object in which to modify the feature |

This method puts the model into a rollback state to allow access to the selections that define this feature. You must use one of the following methods to restore the rollback state:
- IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you modified the feature
- ICrossBreakFeatureData::ReleaseSelectionAccess if you did not

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Get Cross Break Feature Data in Sheet Metal Part (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Cross_Break_Feature_Data_in_Sheet_Metal_Part_Example_CSharp.htm)
- [Get Cross Break Feature Data in Sheet Metal Part (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Cross_Break_Feature_Data_in_Sheet_Metal_Part_Example_VBNET.htm)
- [Get Cross Break Feature Data in Sheet Metal Part (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Cross_Break_Feature_Data_in_Sheet_Metal_Part_Example_VB.htm)
