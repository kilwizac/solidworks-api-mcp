---
type: method
interface: IRefPointFeatureData
member: IAccessSelections
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features, selections]
---

# IRefPointFeatureData.IAccessSelections

Accesses the selections used to create the reference point feature.

## Signature

```csharp
System.Boolean IAccessSelections(ModelDoc2 TopDoc, Component2 Component)
```

## Parameters

- `TopDoc` (ModelDoc2): Top-level document (see Remarks)
- `Component` (Component2): Component in which the feature is to be modified (see Remarks)

## Return Value

True if the selections were successfully accessed, false if not

## Remarks

| To modify a feature in a... | Then... |
|---|---|
| Part | TopDoc argument is the IModelDoc2 for the part; Component argument is NULL |
| Assembly | TopDoc is the IModelDoc2 object for the assembly; Component argument is the IComponent2 object in which the feature is to be modified |

This method puts the model into a rollback state to allow access to the selections that define this feature. You must use either of the following methods to restore the rollback state:
- IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you modified the feature
- IRefPointFeatureData::ReleaseSelectionAccess if you did not

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IRefPointFeatureData.AccessSelections`
