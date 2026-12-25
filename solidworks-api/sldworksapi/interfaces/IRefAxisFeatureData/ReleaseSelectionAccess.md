---
type: method
interface: IRefAxisFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features, selections]
---

# IRefAxisFeatureData.ReleaseSelectionAccess

Releases access to the selections that define this reference axis feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IRefAxisFeatureData::AccessSelections and IRefAxisFeatureData::IAccessSelections put the model in a rollback state to allow access to the selections that define the feature.

Use this method to restore the rollback state if you did not modify the feature, or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did modify the feature.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Get Selections for Reference Axis Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Selections_for_Reference_Axis_Feature_Example_CSharp.htm)
- [Get Selections for Reference Axis Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Selections_for_Reference_Axis_Feature_Example_VBNET.htm)
- [Get Selections for Reference Axis Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Selections_for_Reference_Axis_Feature_Example_VB.htm)
