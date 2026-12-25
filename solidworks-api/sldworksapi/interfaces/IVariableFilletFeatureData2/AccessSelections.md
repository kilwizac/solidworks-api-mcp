---
type: method
interface: IVariableFilletFeatureData2
member: AccessSelections
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, selections]
---

# IVariableFilletFeatureData2.AccessSelections

Gains access to the selections used to define the variable fillet feature.

## Signature

```csharp
System.Boolean AccessSelections(System.Object TopDoc, System.Object Component)
```

## Parameters

- `TopDoc` (System.Object): Top-level document
- `Component` (System.Object): Component in which the feature is to be modified

## Return Value

True if the selections are successfully accessed, false if not

## Remarks

| To modify a feature in a... | Then... |
|---|---|
| Part | TopDoc argument is the IModelDoc2 for the part; Component argument is NULL |
| Assembly | TopDoc is the IModelDoc2 object for the assembly; Component argument is the IComponent2 object in which the feature is to be modified |

This method puts the model into a rollback state to allow access to the selections that define this feature. You must use either of the following methods to restore the rollback state:
- IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you modified the feature
- IVariableFilletFeatureData2::ReleaseSelectionAccess if you did not

## Availability

SOLIDWORKS 2001Plus SP0 and later

## Examples

- [IVariableFilletFeatureData2](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IVariableFilletFeatureData2.html)

## See Also

- `IVariableFilletFeatureData2.IAccessSelections`
