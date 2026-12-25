---
type: method
interface: IBrokenOutSectionFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [features, selections]
---

# IBrokenOutSectionFeatureData.ReleaseSelectionAccess

Releases access to the selections in this broken-out section feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IBrokenOutSectionFeatureData::AccessSelections or IBrokenOutSectionFeatureData::IAccessSelections puts the model into a rollback state to allow access to the selections that define this feature.

Use this method to restore the rollback state if you did not modify the feature or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Get Broken-Out Section Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Broken_Out_Section_Feature_Data_Example_VB.htm)
- [Get Broken-Out Section Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Broken_Out_Section_Feature_Data_Example_VBNET.htm)
- [Get Broken-Out Section Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Broken_Out_Section_Feature_Data_Example_CSharp.htm)
