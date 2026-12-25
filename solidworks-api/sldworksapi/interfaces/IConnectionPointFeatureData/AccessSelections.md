---
type: method
interface: IConnectionPointFeatureData
member: AccessSelections
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP1
categories: [features, selections]
---

# IConnectionPointFeatureData.AccessSelections

Allows access to the selections that describe this connection point feature.

## Signature

```csharp
System.Boolean AccessSelections(System.Object TopDoc, System.Object Component)
```

## Parameters

- `TopDoc` (System.Object): Top-level document
- `Component` (System.Object): Component in which the feature is to be modified

## Return Value

True if the selections were successfully accessed, false if not

## Remarks

| To modify a feature in a... | Then... |
|---|---|
| Part | TopDoc argument is the IModelDoc2 for the part; Component argument is NULL |
| Assembly | TopDoc is the IModelDoc2 object for the assembly; Component argument is the IComponent2 object in which the feature is to be modified |

This method puts the model into a rollback state to allow access to the selections that define this feature. You must use either of the following methods to restore the rollback state:
- IFeature::ModifyDefinition and IFeature::IModifyDefinition2 if you modified the feature
- IConnectionPointFeatureData::ReleaseSelectionAccess if you did not

## Availability

SOLIDWORKS 2010 SP01, Revision Number 18.1

## See Also

- `IConnectionPointFeatureData.IAccessSelections`
