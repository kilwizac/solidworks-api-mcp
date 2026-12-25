---
type: method
interface: IJoinFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, selections]
---

# IJoinFeatureData.ReleaseSelectionAccess

Releases access to the selections that define this join feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IJoinFeatureData::AccessSelections puts the model into a rollback state to allow access to the selections that define this feature.

Use this method to restore the rollback state if you did not modify the feature or use IFeature::ModifyDefinition or IFeature::IModifyDefintion2 if you did.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Insert Join Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Join_Feature_Example_CSharp.htm)
- [Insert Join Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Join_Feature_Example_VBNET.htm)
- [Insert Join Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Join_Feature_Example_VB.htm)
