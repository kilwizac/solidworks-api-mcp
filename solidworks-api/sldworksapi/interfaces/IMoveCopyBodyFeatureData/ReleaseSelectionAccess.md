---
type: method
interface: IMoveCopyBodyFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry, selections]
---

# IMoveCopyBodyFeatureData.ReleaseSelectionAccess

Releases access to the selections that define this move/copy body feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IMoveCopyBodyFeatureData::AccessSelections puts the model into a rollback state to allow access to the selections that define this feature.

Use this method to restore the rollback state if you did not modify the feature or use IFeature::ModifyDefinition or IFeature::IModifyDefintion2 if you did.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Copy and Rotate Body Using Edge (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Copy_and_Rotate_Body_using_Edge_Example_VB.htm)
- [Move and Copy Body By Setting Transforms (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_and_Copy_Body_by_Setting_Transforms_Example_VB.htm)
- [Set Bodies for Move/Copy (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Bodies_for_Move_Copy_Example_VB.htm)
- [Set Bodies for Move/Copy (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Bodies_for_Move_Copy_Example_VBNET.htm)
- [Set Bodies for Move/Copy (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Bodies_for_Move_Copy_Example_VB.htm)
