---
type: method
interface: IFoldsFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features, selections]
---

# IFoldsFeatureData.ReleaseSelectionAccess

Releases access to selections that describe this fold feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IFoldsFeatureData::AccessSelections and IFoldsFeatureData::IAccessSelections2 put the model into a rollback state to allow access to the selections that define the fold feature.

Use this method to restore the rollback state if you did not modify the fold feature, or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did modify the fold feature.

## Availability

SOLIDWORKS 2001 SP2, Revision Number 9.2

## Examples

- [Insert and Access Fold Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Access_Fold_Feature_Example_CSharp.htm)
- [Insert and Access Fold Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Access_Fold_Feature_Example_VBNET.htm)
- [Insert and Access Fold Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Access_Fold_Feature_Example_VB.htm)
