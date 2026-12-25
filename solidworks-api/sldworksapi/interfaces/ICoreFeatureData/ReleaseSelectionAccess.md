---
type: method
interface: ICoreFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features, selections]
---

# ICoreFeatureData.ReleaseSelectionAccess

Releases access to the selections that describe this core feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

ICoreFeatureData::AccessSelections puts the model into a rollback state to allow access to the selections that define this feature.

Use this method to restore the rollback state if you did not modify the feature or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Get Core Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Core_Feature_Example_CSharp.htm)
- [Get Core Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Core_Feature_Example_VBNET.htm)
- [Get Core Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Core_Feature_Example_VB.htm)
