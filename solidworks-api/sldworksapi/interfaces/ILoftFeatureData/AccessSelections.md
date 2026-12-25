---
type: method
interface: ILoftFeatureData
member: AccessSelections
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, selections]
---

# ILoftFeatureData.AccessSelections

Accesses the selections used to define the loft feature.

## Signature

```csharp
System.Boolean AccessSelections(System.Object TopDoc, System.Object Component)
```

## Parameters

- `TopDoc` (System.Object): Top-level document (see Remarks)
- `Component` (System.Object): Component in which the feature is to be modified (see Remarks)

## Return Value

True if the selections were accessed successfully, false if not

## Remarks

| To modify a feature in a... | Then... |
|---|---|
| Part | TopDoc argument is the IModelDoc2 for the part; Component argument is NULL |
| Assembly | TopDoc is the IModelDoc2 object for the assembly; Component argument is the IComponent2 object in which the feature is to be modified |

This method puts the model into a rollback state to allow access to the selections that define this feature. You must use either of the following methods to restore the rollback state:
- IFeature::ModifyDefinition if you modified the feature
- ILoftFeatureData::ReleaseSelectionAccess if you did not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get Guide Curves in Loft Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Guide_Curves_in_Loft_Feature_Example_CSharp.htm)
- [Get Guide Curves in Loft Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Guide_Curves_in_Loft_Feature_Example_VBNET.htm)
- [Get Guide Curves in Loft Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Guide_Curves_in_Loft_Feature_Example_VB.htm)

## See Also

- `ILoftedBendsFeatureData.IAccessSelections`
