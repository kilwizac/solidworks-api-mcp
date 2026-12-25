---
type: method
interface: IMirrorSolidFeatureData
member: AccessSelections
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [features, selections]
---

# IMirrorSolidFeatureData.AccessSelections

Gains access to the selections that define the mirror solid feature.

## Signature

```csharp
System.Boolean AccessSelections(System.Object TopDoc, System.Object Component)
```

## Parameters

- `TopDoc` (System.Object): Top-level document (see Remarks)
- `Component` (System.Object): Top-level document (see Remarks)

## Return Value

True if the selections were successfully accessed, false if not

## Remarks

| To modify a feature in a... | Then... |
|---|---|
| Part | TopDoc argument is the IModelDoc2 for the part; Component argument is Nothing or null |
| Assembly | TopDoc is the IModelDoc2 object for the assembly; Component argument is the IComponent2 object in which the feature is to be modified |

This method puts the model into a rollback state to allow access to the selections that define this feature. You must use either of the following methods to restore the rollback state:
- IFeature::ModifyDefinition if you modified the feature
- IMirrorSolidFeatureData::ReleaseSelectionAccess if you did not

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## Examples

- [Get Mirror Solid Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mirror_Solid_Feature_Data_Example_CSharp.htm)
- [Get Mirror Solid Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mirror_Solid_Feature_Data_Example_VBNET.htm)
- [Get Mirror Solid Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mirror_Solid_Data_Example_VB.htm)

## See Also

- `IMirrorSolidFeatureData.IAccessSelections2`
