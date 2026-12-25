---
type: method
interface: ICrossBreakFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features, selections]
---

# ICrossBreakFeatureData.ReleaseSelectionAccess

Releases access to the selections that define this cross break feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

ICrossBreakFeatureData::AccessSelections puts the model into a rollback state to allow access to the selections that define this feature.

Use this method to restore the rollback state if you did not modify the feature. Use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Get Cross Break Feature Data in Sheet Metal Part (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Cross_Break_Feature_Data_in_Sheet_Metal_Part_Example_CSharp.htm)
- [Get Cross Break Feature Data in Sheet Metal Part (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Cross_Break_Feature_Data_in_Sheet_Metal_Part_Example_VBNET.htm)
- [Get Cross Break Feature Data in Sheet Metal Part (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Cross_Break_Feature_Data_in_Sheet_Metal_Part_Example_VB.htm)
