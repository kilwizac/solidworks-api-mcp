---
type: method
interface: IStructuralMemberFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, selections]
---

# IStructuralMemberFeatureData.ReleaseSelectionAccess

Releases access to the selections that define this structural member.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IStructuralMemberFeatureData::AccessSelections puts the model in a rollback state to allow access to the selections that define the feature.

Use this method to restore the rollback state if you did not modify the feature, or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did modify the feature.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Insert Structural Weldment (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Structural_Weldment_Example_CSharp.htm)
- [Insert Structural Weldment (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Structural_Weldment_Example_VBNET.htm)
- [Insert Structural Weldment (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Structural_Weldment_Example_VB.htm)
