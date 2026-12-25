---
type: method
interface: IStructuralMemberFeatureData
member: AccessSelections
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, selections]
---

# IStructuralMemberFeatureData.AccessSelections

Gains access to the selections that define this structural member.

## Signature

```csharp
System.Boolean AccessSelections(ModelDoc2 TopDoc, Component2 Component)
```

## Parameters

- `TopDoc` (ModelDoc2): Top-level document
- `Component` (Component2): Component for the feature

## Return Value

True if the selections where successfully accessed, false if not

## Remarks

| To modify a feature in a... | Then... |
|---|---|
| Part | TopDoc argument is the IModelDoc2 for the part; Component argument is NULL |
| Assembly | TopDoc is the IModelDoc2 object for the assembly; Component argument is the IComponent2 object in which the feature is to be modified |

This method puts the model into a rollback state to allow access to the selections that define this feature. You must use either of the following methods to restore the rollback state:
- IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you modified the feature
- IStructuralMemberFeatureData::ReleaseSelctionAccess if you did not

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Insert Structural Weldment (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Structural_Weldment_Example_CSharp.htm)
- [Insert Structural Weldment (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Structural_Weldment_Example_VBNET.htm)
- [Insert Structural Weldment (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Structural_Weldment_Example_VB.htm)
- [Set Profile for Structural Member (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Profile_for_Structural_Member_Example_VB.htm)
