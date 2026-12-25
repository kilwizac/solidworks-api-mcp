---
type: method
interface: IMirrorPatternFeatureData
member: AccessSelections
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2000 SP2
categories: [features, selections]
---

# IMirrorPatternFeatureData.AccessSelections

Gains access to the selections that define the mirror pattern feature.

## Signature

```csharp
System.Boolean AccessSelections(System.Object TopDoc, System.Object Component)
```

## Parameters

- `TopDoc` (System.Object): Top-level document (see Remarks)
- `Component` (System.Object): Component in which the feature is to be modified (see Remarks)

## Return Value

True if the selections were successfully accessed, false if not

## Remarks

| To modify a feature in a... | Then... |
|---|---|
| Part | TopDoc argument is the IModelDoc2 for the part; Component argument is Nothing or null |
| Assembly | TopDoc is the IModelDoc2 object for the assembly; Component argument is the IComponent2 object in which the feature is to be modified |

This method puts the model into a rollback state to allow access to the selections that define this feature. You must use either of the following methods to restore the rollback state:
- IFeature::ModifyDefinition if you modified the feature
- IMirrorPatternFeatureData::ReleaseSelectionAccess if you did not

## Availability

SOLIDWORKS 2000 SP2, Revision Number 8.2

## Examples

- [Get Mirror Pattern Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mirror_Pattern_Feature_Data_Example_CSharp.htm)
- [Get Mirror Pattern Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mirror_Pattern_Feature_Data_Example_VBNET.htm)
- [Get Mirror Pattern Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mirror_Feature_Data_Example_VB.htm)

## See Also

- `IMirrorPatternFeatureData.IAccessSelections2`
