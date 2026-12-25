---
type: method
interface: IChamferFeatureData2
member: AccessSelections
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, selections]
---

# IChamferFeatureData2.AccessSelections

Gains access to the selections that define this chamfer feature.

## Signature

```csharp
System.Boolean AccessSelections(System.Object TopDoc, System.Object Component)
```

## Parameters

- `TopDoc` (System.Object): Top-level document
- `Component` (System.Object): Component in which the feature is to be modified

## Return Value

True if the selections were successfully accessed

## Remarks

Remarks

| To modify a feature in a... | Then... |
|---|---|
| Part | TopDoc argument is the IModelDoc2 for the part; Component argument is NULL |
| Assembly | TopDoc argument is the IModelDoc2 object for the assembly; Component argument is the IComponent2 object in which the feature is to be modified |

This method puts the model into a rollback state to allow access to the selections that define this feature. You must use either of the following methods to restore the rollback state:
- IFeature::ModifyDefinition if you modified the feature
- IChamferFeatureData2::ReleaseSelectionAccess if not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get Edge Chamfer Distances (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Edge_Chamfer_Distances_Example_CSharp.htm)
- [Get Edge Chamfer Distances (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Edge_Chamfer_Distances_Example_VBNET.htm)
- [Get Edge Chamfer Distances (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Edge_Chamfer_Distances_Example_VB.htm)

## See Also

- `IChamferFeatureData2.IAccessSelections`
