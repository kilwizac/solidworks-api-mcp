---
type: method
interface: ILoftFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, selections]
---

# ILoftFeatureData.ReleaseSelectionAccess

Releases access to the selections for this loft feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

ILoftFeatureData::AccessSelections and ILoftFeatureData::IAccessSelections put the model into a rollback state to allow access to the selections that define this feature.

Use this method to restore the rollback state if you did not modify the feature or use IFeature::ModifyDefinition or IFeature::IModifyDefintion2 if you did.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get Guide Curves in Loft Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Guide_Curves_in_Loft_Feature_Example_CSharp.htm)
- [Get Guide Curves in Loft Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Guide_Curves_in_Loft_Feature_Example_VBNET.htm)
- [Get Guide Curves in Loft Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Guide_Curves_in_Loft_Feature_Example_VB.htm)
