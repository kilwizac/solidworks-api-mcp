---
type: method
interface: IHoleSeriesFeatureData2
member: IAccessSelections
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features, selections]
---

# IHoleSeriesFeatureData2.IAccessSelections

Gains access to the selections that define this hole series feature.

## Signature

```csharp
System.Boolean IAccessSelections(ModelDoc TopDoc, Component Component)
```

## Parameters

- `TopDoc` (ModelDoc): Top-level document (see Remarks)
- `Component` (Component): Component in which the feature is to be modified (see Remarks)

## Return Value

True if the selections are successfully accessed, false if not

## Remarks

| To modify a feature in a... | Then... |
|---|---|
| Part | TopDoc argument is the IModelDoc2 for the part; Component argument is NULL |
| Assembly | TopDoc is the IModelDoc2 object for the assembly; Component argument is the IComponent2 object in which the feature is to be modified |

This method puts the model into a rollback state to allow access to the selections that define this feature. You must use either of the following methods to restore the rollback state:
- IFeature::IModifyDefinition2 if you modified the feature
- IHoleSeriesFeatureData2::ReleaseSelectionAccess if you did not

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## See Also

- `IHoleSeriesFeatureData2.AccessSelections`
